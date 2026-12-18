import {routing} from "@/i18n/routing";

const whatsapp = process.env.KARDAN_WHATSAPP_NUMBER?.replace(/\D/g, "");
const telegram = process.env.KARDAN_TELEGRAM_USERNAME?.replace(/^@/, "");
const newsletter = process.env.KARDAN_NEWSLETTER_URL;

export const siteConfig = {
    name: "Kardan Customs",
    shortName: "Kardan",
    url: process.env.NEXT_PUBLIC_SITE_URL || "https://kardan-customs.vercel.app",
    defaultLocale: routing.defaultLocale,
    locales: routing.locales,
    newsletter: newsletter?.startsWith("https://") ? newsletter : undefined,
    social: {
        instagram: "https://www.instagram.com/kardan.tarkhis/",
        linkedin: "https://www.linkedin.com/company/kardan-tarkhis/",
        telegram: telegram && /^[a-zA-Z0-9_]{5,32}$/.test(telegram) ? "https://t.me/" + telegram : undefined,
        whatsapp: whatsapp && /^[1-9]\d{7,14}$/.test(whatsapp) ? "https://wa.me/" + whatsapp : undefined,
    },
    contact: {
        landline1: process.env.KARDAN_OFFICE_PHONE_1 ?? "+982100000000",
        landline2: process.env.KARDAN_OFFICE_PHONE_2 ?? "+982100000001",
        mobile: process.env.KARDAN_MOBILE_PHONE ?? "+989100000000",
        whatsapp: whatsapp || "989100000000",
        bale: process.env.KARDAN_BALE_URL ?? "https://ble.ir/your_bale_id",
        email: process.env.KARDAN_PUBLIC_EMAIL || "info@kardancustoms.com",
        latitude: Number(process.env.KARDAN_LATITUDE || 35.728425),
        longitude: Number(process.env.KARDAN_LONGITUDE || 51.32025),
    },
    organization: {
        logoPath: "/logo.png",
        email: process.env.KARDAN_PUBLIC_EMAIL || undefined,
    },
} as const;

export type SiteLocale = (typeof siteConfig.locales)[number];

/** Builds an absolute URL for a given locale + path, used in metadata/sitemap/hreflang. */
export function absoluteUrl(path: string = "", locale?: SiteLocale) {
    const cleanPath = path.startsWith("/") ? path.slice(1) : path;
    const base = siteConfig.url.replace(/\/$/, "");
    const localePrefix = locale ? `/${locale}` : "";
    return cleanPath ? `${base}${localePrefix}/${cleanPath}` : `${base}${localePrefix}`;
}

/** Builds the { [locale]: url } map Next.js expects for alternates.languages (hreflang). */
export function buildLanguageAlternates(path: string = "") {
    return Object.fromEntries(
        siteConfig.locales.map((locale) => [locale, absoluteUrl(path, locale)])
    );
}
