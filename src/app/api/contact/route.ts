import {createHash} from "node:crypto";
import {parseContact} from "@/lib/contact";

// Per-instance burst protection. Turnstile tokens are single-use across instances.
const attempts = new Map<string, {count: number; until: number}>();
function throttled(request: Request) {
    const now = Date.now();
    const ip = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for") ?? request.headers.get("x-real-ip") : "local";
    const key = createHash("sha256").update(ip || "unknown").digest("hex");
    const entry = attempts.get(key);
    if (entry && entry.until > now) return ++entry.count > 5;
    if (attempts.size >= 4096) {
        for (const [k,v] of attempts) if (v.until <= now) attempts.delete(k);
        if (attempts.size >= 4096) return true;
    }
    attempts.set(key, {count: 1, until: now + 300000});
    return false;
}

function fail(status: number, error: string) {
    return Response.json({error}, {status});
}

export async function POST(request: Request) {
    const origin = request.headers.get("origin");
    if (origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get("host"))) {
        return fail(403, "invalid");
    }
    if (throttled(request)) return fail(429, "limit");
    if (!request.headers.get("content-type")?.startsWith("application/json")) return fail(415, "invalid");
    const reader = request.body?.getReader();
    if (!reader) return fail(400, "invalid");
    const bytes = new Uint8Array(24000);
    let offset = 0;
    while (true) {
        const {done, value} = await reader.read();
        if (done) break;
        if (offset + value.length > bytes.length) {
            await reader.cancel();
            return fail(413, "invalid");
        }
        bytes.set(value, offset);
        offset += value.length;
    }
    const body = await new Response(bytes.subarray(0, offset)).json().catch(() => null);
    const message = parseContact(body);
    if (!message || body.website) return fail(400, "invalid");

    const {TURNSTILE_SECRET_KEY: secret, RESEND_API_KEY: key, KARDAN_MAIL_FROM: from, KARDAN_MAIL_TO: to} = process.env;
    if (!secret || !process.env.TURNSTILE_SITE_KEY || !key || !from || !to) return fail(503, "unavailable");
    const token = body.token;
    if (!token || typeof token !== "string" || token.length > 2048) return fail(400, "captcha");

    try {
        const check = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
            method: "POST", body: new URLSearchParams({secret, response: token}), signal: AbortSignal.timeout(8000),
        });
        if (!check.ok || (await check.json()).success !== true) return fail(403, "captcha");
        const response = await fetch("https://api.resend.com/emails", {
            method: "POST",
            headers: {"Authorization": "Bearer " + key, "Content-Type": "application/json",
                "Idempotency-Key": createHash("sha256").update(JSON.stringify(message)).digest("hex")},
            body: JSON.stringify({
                from, to: [to], subject: message.subject,
                text: [message.name, message.replyTo, "", message.message].join("\n"),
                reply_to: message.replyTo.includes("@") ? message.replyTo : undefined,
            }),
            signal: AbortSignal.timeout(10000),
        });
        if (!response.ok || !(await response.json()).id) return fail(502, "error");
        return Response.json({sent: true});
    } catch {
        return fail(502, "error");
    }
}
