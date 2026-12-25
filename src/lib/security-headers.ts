export const nonceCspEnabled = process.env.KARDAN_NONCE_CSP === "1" && process.env.NODE_ENV === "production";

export function contentSecurityPolicy(nonce?: string) {
    const devScript = process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : "";
    const inlineScript = nonce ? `'nonce-${nonce}'` : "'unsafe-inline'";
    return [
        "default-src 'self'",
        `script-src 'self' https://challenges.cloudflare.com ${inlineScript}${devScript}`,
        "script-src-attr 'none'",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self' https://challenges.cloudflare.com",
        "frame-src https://challenges.cloudflare.com https://www.openstreetmap.org",
        "frame-ancestors 'none'",
        "object-src 'none'",
        "base-uri 'none'",
        "form-action 'self' mailto:",
    ].join("; ");
}
