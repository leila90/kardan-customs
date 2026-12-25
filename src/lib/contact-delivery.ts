import {siteConfig} from "./site-config";

export function getContactDelivery() {
    if (process.env.KARDAN_CONTACT_ENABLED !== "1") return null;
    const {
        TURNSTILE_SITE_KEY: siteKey, TURNSTILE_SECRET_KEY: secret, RESEND_API_KEY: apiKey,
        KARDAN_MAIL_FROM: from, KARDAN_MAIL_TO: to,
        UPSTASH_REDIS_REST_URL: redisBase, UPSTASH_REDIS_REST_TOKEN: redisToken,
    } = process.env;
    const redisUrl = redisBase && URL.canParse(redisBase) ? new URL(redisBase) : undefined;

    if (!siteKey || !secret || !apiKey || !from || !to || !redisToken ||
        !redisUrl || redisUrl.protocol !== "https:" || !redisUrl.hostname.endsWith(".upstash.io") ||
        redisUrl.username || redisUrl.password || redisUrl.pathname !== "/" || redisUrl.search || redisUrl.hash) {
        return null;
    }
    return {siteKey, secret, apiKey, from, to, redisUrl: redisUrl.origin, redisToken};
}

export function acceptsContactOrigin(origin: string) {
    if (origin === siteConfig.url) return true;
    if (process.env.VERCEL_ENV !== "preview") return false;
    return [process.env.VERCEL_URL, process.env.VERCEL_BRANCH_URL]
        .some((host) => host && origin === `https://${host}`);
}
