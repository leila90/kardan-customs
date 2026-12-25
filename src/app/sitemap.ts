import type {MetadataRoute} from "next";
import {absoluteUrl, buildLanguageAlternates, siteConfig} from "@/lib/site-config";
import {getAllPosts} from "@/lib/blog/posts";
import {blogPath, collectionPages, collectionSlugs, privacyPath} from "@/lib/site-pages";

export default function sitemap(): MetadataRoute.Sitemap {
    const pages = ["", ...collectionSlugs.filter((slug) => collectionPages[slug].index), blogPath, privacyPath];
    const posts = getAllPosts().map((post) => ({
        path: `${blogPath}/${post.slug}`,
        lastModified: post.updatedAt,
    }));
    return [
        ...pages.map((path) => ({path, lastModified: undefined})),
        ...posts,
    ].flatMap(({path, lastModified}) => siteConfig.locales.map((locale) => ({
        url: absoluteUrl(path, locale),
        ...(lastModified ? {lastModified: new Date(lastModified)} : {}),
        alternates: {languages: buildLanguageAlternates(path)},
    })));
}
