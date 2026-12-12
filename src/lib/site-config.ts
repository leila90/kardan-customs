import { routing } from "@/i18n/routing";

/**
 * Single source of truth for site-wide SEO facts.
 * Change the domain / brand / social links here once and every
 * metadata, sitemap, robots.txt and JSON-LD block updates automatically.
 */
export const siteConfig = {
    name: "Kardan Customs",
    shortName: "Kardan",
    /** TODO: replace with the real production domain before launch */
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://kardancustoms.com",
    defaultLocale: routing.defaultLocale,
    locales: routing.locales,
    social: {
        instagram: "https://instagram.com/kardancustoms",
        linkedin: "https://linkedin.com/company/kardancustoms",
        telegram: "https://t.me/kardancustoms",
    },
    contact: {
        landline1: process.env.KARDAN_OFFICE_PHONE_1 ?? "+982100000000",
        landline2: process.env.KARDAN_OFFICE_PHONE_2 ?? "+982100000001",
        mobile: process.env.KARDAN_MOBILE_PHONE ?? "+989100000000",
        whatsapp: process.env.KARDAN_WHATSAPP_NUMBER ?? "989100000000",
        bale: process.env.KARDAN_BALE_URL ?? "https://ble.ir/your_bale_id",
    },
    organization: {
        legalName: "Kardan Customs Brokerage",
        logoPath: "/logo.png",
        email: "info@kardancustoms.com",
        address: "Tehran Province, Tehran, Behnam St, P8HC+94C, Iran",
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
