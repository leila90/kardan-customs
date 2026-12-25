import KnowledgeSearch from "./knowledge-search";
import Image from "next/image";
import {Clock3} from "lucide-react";
import {getLocale, getTranslations} from "next-intl/server";
import {Link} from "@/i18n/navigation";
import SectionAction, {sectionActionClass} from "@/components/ui/section-action";
import Title from "@/components/ui/title";
import {getAllPosts, readingMinutes} from "@/lib/blog/posts";
import {blogPath} from "@/lib/site-pages";
import type {SiteLocale} from "@/lib/site-config";

const realCaseImageByPost: Record<string, string> = {
    "customs-clearance-process": "/images/realcase/3.jpg",
    "order-registration-guide": "/images/realcase/2.jpg",
    "customs-tariff-basics": "/images/realcase/1.jpg",
};

export default async function KnowledgePreview({full = false}: {full?: boolean}) {
    const locale = (await getLocale()) as SiteLocale;
    const t = await getTranslations("KnowledgePreview");
    const posts = getAllPosts();
    const blog = await getTranslations("Blog");
    if (full) {
        const guides = posts.map(post => ({
            slug: post.slug, title: post.title[locale], desc: post.description[locale],
            text: post.content[locale].join(" "),
        }));
        return <section className="section-inset section-stack">
            <Title brand={t("eyebrow")} title={t("eyebrow")} />
            <KnowledgeSearch posts={guides} full />
            <Link href={`/${blogPath}`} className="font-semibold text-accent underline">{blog("navLink")}</Link>
        </section>;
    }
    const importantPosts = posts.slice(0, 3);
    const tiles = posts.slice(0, 4).map(post => ({
        href: `/blog/${post.slug}`,
        title: post.title[locale],
        image: realCaseImageByPost[post.slug] ?? post.coverImage,
    }));
    if (tiles.length === 3) {
        tiles.splice(1, 0, {href: "/knowledge", title: t("search"), image: "/images/realcase/5.jpg"});
    }
    const dateLocale = locale === "fa" ? "fa-IR" : "en-US";
    const formatDate = (date: string) => new Intl.DateTimeFormat(dateLocale, {
        month: "short",
        day: "numeric",
    }).format(new Date(date));

    return (
        <section id="knowledge" className="section-inset section-stack">
            <Title
                brand={t("eyebrow")}
                title={t("eyebrow")}
                subTitle={t("title")}
                description={t("description")}
            />

            <div className="mt-10 grid gap-4 lg:items-stretch lg:grid-cols-[1fr_1.15fr_1fr] lg:gap-5">
                <section className="flex min-w-0 flex-col" aria-labelledby="knowledge-latest-title">
                    <div className="mb-3 flex items-center gap-4">
                        <h3 id="knowledge-latest-title" className="text-base font-bold text-foreground sm:text-lg">{t("newsHeading")}</h3>
                        <span className="h-px flex-1 bg-gradient-to-l from-accent/55 to-transparent" aria-hidden="true" />
                    </div>
                    <div className="grid gap-3 sm:grid-cols-2 lg:flex-1 lg:grid-cols-1 lg:grid-rows-4">
                        {tiles.map((tile) => (
                            <Link
                                key={tile.href}
                                href={tile.href}
                                className="group relative isolate flex min-h-24 items-end overflow-hidden rounded-control border border-foreground/10 bg-panel p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/45 lg:min-h-0"
                            >
                                <Image src={tile.image} alt="" fill sizes="(min-width: 1024px) 28vw, 100vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-105" />
                                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/65 to-black/30" />
                                <span className="me-auto max-w-[82%] text-sm font-semibold leading-6 text-white transition-colors group-hover:text-accent">
                                    {tile.title}
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>

                <section className="flex min-w-0 flex-col" aria-labelledby="knowledge-important-title">
                    <div className="mb-3 flex items-center gap-4">
                        <h3 id="knowledge-important-title" className="text-base font-bold text-foreground sm:text-lg">{t("importantHeading")}</h3>
                        <span className="h-px flex-1 bg-gradient-to-l from-accent/45 to-transparent ms-4" aria-hidden="true" />
                    </div>
                    <div className="flex flex-1 flex-col gap-3">
                        {importantPosts.map((post) => (
                            <article key={`important-${post.slug}`} className="ui-card group flex min-h-0 flex-1 gap-3 p-3 sm:gap-4 sm:p-4">
                                <Link href={`/blog/${post.slug}`} aria-label={post.title[locale]} className="relative h-20 w-24 shrink-0 overflow-hidden rounded-control sm:h-24 sm:w-32">
                                    <Image src={realCaseImageByPost[post.slug] ?? post.coverImage} alt="" fill sizes="128px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                                </Link>
                                <div className="flex min-w-0 flex-col justify-center">
                                    <p className="mb-1 flex items-center gap-1.5 text-[.68rem] text-accent">
                                        <Clock3 size={12} aria-hidden="true" />
                                        <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
                                        <span aria-hidden="true">·</span>
                                        <span>{t("minuteRead", {minutes: readingMinutes(post, locale)})}</span>
                                    </p>
                                    <h4 className="line-clamp-2 text-sm font-semibold leading-6 text-foreground transition-colors group-hover:text-accent sm:text-base">
                                        <Link href={`/blog/${post.slug}`}>{post.title[locale]}</Link>
                                    </h4>
                                    <p className="mt-1 line-clamp-2 text-xs leading-5 text-muted sm:text-sm">
                                        {post.description[locale]}
                                    </p>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="flex min-w-0 flex-col" aria-labelledby="knowledge-featured-title">
                    <div className="mb-3 flex items-center gap-4">
                        <h3 id="knowledge-featured-title" className="text-base font-bold text-foreground sm:text-lg">{t("featuredHeading")}</h3>
                        <span className="h-px flex-1 bg-gradient-to-l from-accent/45 to-transparent ms-4" aria-hidden="true" />
                    </div>
                    <div className="grid flex-1 grid-cols-2 gap-3 sm:gap-4 lg:grid-rows-2">
                        {tiles.map((tile) => (
                            <Link
                                key={tile.href}
                                href={tile.href}
                                className="group relative isolate flex min-h-44 items-end overflow-hidden rounded-card border border-foreground/10 bg-panel p-3 shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 sm:min-h-52 sm:p-4 lg:min-h-0"
                            >
                                <Image src={tile.image} alt="" fill sizes="(min-width: 1024px) 16vw, 50vw" className="-z-20 object-cover transition-transform duration-700 group-hover:scale-110" />
                                <span className="absolute inset-0 -z-10 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
                                <span className="text-sm font-bold leading-6 text-white transition-colors group-hover:text-accent sm:text-base">
                                    {tile.title}
                                </span>
                            </Link>
                        ))}
                    </div>
                </section>
            </div>
            <div className="action-row mt-6 flex-wrap gap-4">
                <Link href="/knowledge" className={sectionActionClass}>
                    <SectionAction>{t("viewAll")}</SectionAction>
                </Link>
                <Link href={`/${blogPath}`} className="font-semibold text-accent underline">{blog("navLink")}</Link>
            </div>
        </section>
    );
}
