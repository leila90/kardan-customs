import {routing} from "@/i18n/routing";

const defaultSiteUrl = "https://kardan-customs.vercel.app";
const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL?.trim() || defaultSiteUrl);
const local = ["localhost", "127.0.0.1", "[::1]"].includes(siteUrl.hostname);
if ((siteUrl.protocol !== "https:" && !(local && siteUrl.protocol === "http:")) ||
    siteUrl.pathname !== "/" || siteUrl.search || siteUrl.hash || siteUrl.username || siteUrl.password) {
    throw new Error("NEXT_PUBLIC_SITE_URL must be an HTTPS origin or a local HTTP origin.");
}

function httpsLink(value?: string, hostname?: string) {
    const input = value?.trim();
    if (!input || !URL.canParse(input)) return undefined;
    const url = new URL(input);
    if (url.protocol !== "https:" || url.username || url.password) return undefined;
    if (hostname && url.hostname !== hostname) return undefined;
    return url.href;
}

function phone(value?: string) {
    const number = value?.trim().replace(/[\s()-]/g, "").replace(/^00/, "+");
    if (!number || !/^\+?[1-9]\d{7,14}$/.test(number)) return undefined;
    const digits = number.replace(/^\+/, "");
    return ["982100000000", "982100000001", "989100000000"].includes(digits) ? undefined : `+${digits}`;
}

function coordinate(raw: string | undefined, max: number) {
    if (!raw?.trim()) return undefined;
    const value = Number(raw);
    return Number.isFinite(value) && Math.abs(value) <= max ? value : undefined;
}

const officePhoneSlots = [
    phone(process.env.KARDAN_OFFICE_PHONE_1),
    phone(process.env.KARDAN_OFFICE_PHONE_2),
    phone(process.env.KARDAN_MOBILE_PHONE),
] as const;
const whatsApp = phone(process.env.KARDAN_WHATSAPP_NUMBER);
const telegram = process.env.KARDAN_TELEGRAM_USERNAME?.trim().replace(/^@/, "");
const bale = httpsLink(process.env.KARDAN_BALE_URL, "ble.ir");
const email = process.env.KARDAN_PUBLIC_EMAIL?.trim() || "info@kardancustoms.com";
const latitude = coordinate(process.env.KARDAN_LATITUDE, 90);
const longitude = coordinate(process.env.KARDAN_LONGITUDE, 180);

export const siteConfig = {
    name: "Kardan Customs",
    shortName: "Kardan",
    url: siteUrl.origin,
    defaultLocale: routing.defaultLocale,
    locales: routing.locales,
    newsletter: httpsLink(process.env.KARDAN_NEWSLETTER_URL),
    social: {
        instagram: "https://www.instagram.com/kardan.tarkhis/",
        linkedin: "https://www.linkedin.com/company/kardan-tarkhis/",
        telegram: telegram && /^[a-zA-Z0-9_]{5,32}$/.test(telegram) ? "https://t.me/" + telegram : undefined,
        whatsapp: whatsApp ? "https://wa.me/" + whatsApp.slice(1) : undefined,
        bale: bale && !new URL(bale).pathname.startsWith("/your_bale_id") ? bale : undefined,
    },
    contact: {
        officePhoneSlots,
        phones: Array.from(new Set(officePhoneSlots.filter((value): value is string => !!value))),
        email: /^[\w.%+-]+@[\w.-]+\.[a-z]{2,}$/i.test(email) ? email : undefined,
        coordinates: latitude !== undefined && longitude !== undefined ? {latitude, longitude} : undefined,
    },
    organization: {logoPath: "/logo.png"},
} as const;

export type SiteLocale = (typeof siteConfig.locales)[number];

export function absoluteUrl(path = "", locale?: SiteLocale) {
    const cleanPath = path.replace(/^\/+/, "");
    const localePrefix = locale ? `/${locale}` : "";
    return cleanPath ? `${siteConfig.url}${localePrefix}/${cleanPath}` : `${siteConfig.url}${localePrefix}`;
}

export function buildLanguageAlternates(path = "") {
    return Object.fromEntries([
        ...siteConfig.locales.map((locale) => [locale, absoluteUrl(path, locale)]),
        ["x-default", absoluteUrl(path, siteConfig.defaultLocale)],
    ]);
}
