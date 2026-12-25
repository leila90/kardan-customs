import type {Metadata} from "next";
import {absoluteUrl, buildLanguageAlternates, siteConfig, type SiteLocale} from "./site-config";

type PageMetadata = {
    locale: SiteLocale;
    path?: string;
    title: string;
    description: string;
    image?: string;
    index?: boolean;
    article?: {publishedTime: string; modifiedTime: string};
};

export function pageMetadata({locale, path = "", title, description, image, index = true, article}: PageMetadata): Metadata {
    const url = absoluteUrl(path, locale);
    const imageUrl = absoluteUrl(image || "/images/hero/customs-broker.webp");
    const graph = {
        siteName: siteConfig.name,
        locale: locale === "fa" ? "fa_IR" : "en_US",
        alternateLocale: [locale === "fa" ? "en_US" : "fa_IR"],
        title, description, url,
        images: [{url: imageUrl, alt: title}],
    };
    return {
        title, description,
        metadataBase: new URL(siteConfig.url),
        alternates: {canonical: url, languages: buildLanguageAlternates(path)},
        openGraph: article ? {type: "article", ...graph, ...article} : {type: "website", ...graph},
        twitter: {card: "summary_large_image", title, description, images: [imageUrl]},
        robots: {index, follow: true},
    };
}
