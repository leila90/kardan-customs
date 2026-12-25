import {createHash, createHmac} from "node:crypto";
import {isIP} from "node:net";
import {contactAction, parseContact} from "@/lib/contact";
import {acceptsContactOrigin, getContactDelivery} from "@/lib/contact-delivery";

const rateScript = `
for i, key in ipairs(KEYS) do
    local count = redis.call("INCR", key)
    if count == 1 then redis.call("EXPIRE", key, ARGV[1]) end
    if count > tonumber(ARGV[i + 1]) then return 0 end
end
return 1
`;

async function withinRateLimit(request: Request, config: NonNullable<ReturnType<typeof getContactDelivery>>, origin: string) {
    const forwarded = process.env.VERCEL === "1" ? request.headers.get("x-vercel-forwarded-for")?.trim() : undefined;
    const scope = `kardan:contact:${new URL(origin).hostname}`;
    const keys = [`${scope}:all`];
    const limits = ["120"];
    if (forwarded && isIP(forwarded)) {
        const client = createHmac("sha256", config.redisToken).update(forwarded).digest("hex");
        keys.unshift(`${scope}:${client}`);
        limits.unshift("5");
    }
    const response = await fetch(config.redisUrl, {
        method: "POST",
        headers: {"Authorization": `Bearer ${config.redisToken}`, "Content-Type": "application/json"},
        body: JSON.stringify(["EVAL", rateScript, keys.length, ...keys, "300", ...limits]),
        signal: AbortSignal.timeout(2500),
        cache: "no-store",
    });
    if (!response.ok) throw new Error("rate_limit_unavailable");
    const {result} = await response.json();
    if (result !== 0 && result !== 1) throw new Error("rate_limit_invalid_response");
    return result === 1;
}

function fail(status: number, error: string) {
    return Response.json({error}, {
        status,
        headers: {"Cache-Control": "no-store", ...(status === 429 ? {"Retry-After": "300"} : {})},
    });
}

async function readMessage(request: Request) {
    const reader = request.body?.getReader();
    if (!reader) return null;
    const bytes = new Uint8Array(24000);
    let offset = 0;
    try {
        while (true) {
            const {done, value} = await reader.read();
            if (done) return {body: await new Response(bytes.subarray(0, offset)).json().catch(() => null)};
            if (offset + value.length > bytes.length) {
                await reader.cancel();
                return {tooLarge: true};
            }
            bytes.set(value, offset);
            offset += value.length;
        }
    } finally {
        reader.releaseLock();
    }
}

export async function POST(request: Request) {
    const config = getContactDelivery();
    if (!config) return fail(404, "unavailable");
    const origin = request.headers.get("origin");
    if (!origin || !acceptsContactOrigin(origin)) return fail(403, "invalid");
    if (request.headers.get("content-type")?.split(";")[0].trim().toLowerCase() !== "application/json") {
        return fail(415, "invalid");
    }
    if (Number(request.headers.get("content-length")) > 24000) return fail(413, "invalid");

    try {
        if (!await withinRateLimit(request, config, origin)) return fail(429, "limit");
    } catch {
        console.error("[contact] Rate limiter unavailable");
        return fail(503, "unavailable");
    }

    const read = await readMessage(request).catch(() => null);
    if (read?.tooLarge) return fail(413, "invalid");
    const body = read?.body;
    const message = parseContact(body);
    if (!message || body.website) return fail(400, "invalid");
    const token = body.token;
    if (typeof token !== "string" || !token || token.length > 2048) return fail(400, "captcha");

    let stage = "Turnstile";
    try {
        const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
            method: "POST",
            body: new URLSearchParams({secret: config.secret, response: token}),
            signal: AbortSignal.timeout(8000),
            cache: "no-store",
        });
        if (!check.ok) throw new Error("turnstile_unavailable");
        const verification = await check.json();
        if (verification.success !== true || verification.action !== contactAction ||
            verification.hostname !== new URL(origin).hostname) {
            return fail(403, "captcha");
        }

        stage = "Resend";
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${config.apiKey}`,
                "Content-Type": "application/json",
                "Idempotency-Key": createHash("sha256").update(JSON.stringify(message)).digest("hex"),
            },
            body: JSON.stringify({
                from: config.from, to: [config.to], subject: message.subject,
                text: [message.name, message.replyTo, "", message.message].join("\n"),
                reply_to: message.replyTo.includes("@") ? message.replyTo : undefined,
            }),
            signal: AbortSignal.timeout(10000),
            cache: "no-store",
        });
        if (!response.ok || !(await response.json()).id) throw new Error("resend_unavailable");
        return Response.json({sent: true}, {headers: {"Cache-Control": "no-store"}});
    } catch {
        console.error(`[contact] ${stage} request failed`);
        return fail(502, "error");
    }
}
