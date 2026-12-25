import type {NextConfig} from "next";
import createNextIntlPlugin from "next-intl/plugin";
import {contentSecurityPolicy} from "./src/lib/security-headers";

const withNextIntl = createNextIntlPlugin();
const securityHeaders = [
    {key: "X-Frame-Options", value: "DENY"},
    {key: "X-Content-Type-Options", value: "nosniff"},
    {key: "Referrer-Policy", value: "strict-origin-when-cross-origin"},
    {key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()"},
    {key: "Content-Security-Policy", value: contentSecurityPolicy()},
];

const nextConfig: NextConfig = {
    poweredByHeader: false,
    async headers() {
        return [{source: "/:path*", headers: securityHeaders}];
    },
};

export default withNextIntl(nextConfig);
