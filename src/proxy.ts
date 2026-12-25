import {randomBytes} from "node:crypto";
import {NextResponse, type NextRequest} from "next/server";
import createMiddleware from "next-intl/middleware";
import {routing} from "./i18n/routing";
import {contentSecurityPolicy, nonceCspEnabled} from "./lib/security-headers";
import {siteConfig} from "./lib/site-config";

const localize = createMiddleware(routing);

export default function proxy(request: NextRequest) {
    const canonical = new URL(siteConfig.url);
    const preview = process.env.VERCEL_ENV === "preview";
    if (process.env.VERCEL_ENV === "production" && request.nextUrl.host === "kardan-customs.vercel.app" &&
        canonical.host !== request.nextUrl.host) {
        canonical.pathname = request.nextUrl.pathname;
        canonical.search = request.nextUrl.search;
        return NextResponse.redirect(canonical, 308);
    }

    const nonce = nonceCspEnabled ? randomBytes(18).toString("base64") : undefined;
    if (nonce) {
        request.headers.set("x-nonce", nonce);
        request.headers.set("content-security-policy", contentSecurityPolicy(nonce));
    }
    const response = localize(request);
    if (nonce) response.headers.set("content-security-policy", contentSecurityPolicy(nonce));
    if (preview) response.headers.set("x-robots-tag", "noindex");
    return response;
}

export const config = {
    matcher: "/((?!api|trpc|_next|_vercel|.*\\..*).*)",
};
