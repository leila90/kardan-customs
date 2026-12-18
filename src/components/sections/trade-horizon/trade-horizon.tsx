import Image from "next/image";
import {ArrowLeft, ArrowRight, Quote} from "lucide-react";
import {getLocale, getTranslations} from "next-intl/server";
import {Link} from "@/i18n/navigation";
import Title from "@/components/ui/title";
import SectionAction, {sectionActionClass} from "@/components/ui/section-action";
import {getAllPosts} from "@/lib/blog/posts";
import type {SiteLocale} from "@/lib/site-config";

const realCaseImageByPost: Record<string, string> = {
    "customs-clearance-process": "/images/realcase/3.jpg",
    "order-registration-guide": "/images/realcase/2.jpg",
    "customs-tariff-basics": "/images/realcase/1.jpg",
    "customs-tariff-basics1": "/images/realcase/5.jpg",
};

export default async function TradeHorizon({full = false}: {full?: boolean}) {
    const locale = (await getLocale()) as SiteLocale;
    const t = await getTranslations("TradeHorizon");
    const posts = getAllPosts();
    const featuredPost = posts.find((post) => post.slug === "customs-tariff-basics") ?? posts[0];
    const sidePosts = posts
        .filter((post) => post.slug !== featuredPost?.slug && post.slug !== "customs-tariff-basics1")
        .slice(0, 2);
    const sideCategories = [t("riskCategory"), t("experienceCategory")];

    if (!featuredPost) return null;

    return (
        <section id="trade-horizon" className="section-inset section-stack">
            <Title
                brand={t("brand")}
                title={t("title")}
                subTitle={t("subTitle")}
                description={t("description")}
            />

            <div className="mt-8 grid gap-7 lg:grid-cols-[.9fr_1.1fr] lg:gap-10 xl:gap-14">
                <div className="order-2 flex min-w-0 flex-col gap-3 lg:order-2">
                    <div className="flex flex-1 flex-col gap-3">
                        {sidePosts.map((post, index) => (
                            <Link
                                key={post.slug}
                                href={`/blog/${post.slug}`}
                                className="group relative flex flex-1 items-center overflow-hidden rounded-card border border-foreground/15 bg-panel/45 px-5 py-5 text-start transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/40 hover:bg-panel/75 hover:shadow-lg hover:shadow-black/10 sm:px-6 sm:py-6"
                            >
                                <span className="absolute inset-y-5 right-0 w-1 rounded-s-full bg-foreground/35 transition-colors duration-300 group-hover:bg-accent" aria-hidden="true" />
                                <Quote size={21} className="absolute right-5 top-4 text-foreground/30 transition-colors duration-300 group-hover:text-accent/70 sm:right-6" aria-hidden="true" />
                                <span className="min-w-0 flex-1 pe-8">
                                    <span className="mb-1.5 block text-xs font-semibold tracking-wide text-accent sm:text-sm">
                                        {sideCategories[index] ?? t("riskCategory")}
                                    </span>
                                    <span className="line-clamp-2 block text-base font-bold leading-7 text-foreground transition-colors group-hover:text-accent sm:text-lg">
                                        {post.title[locale]}
                                    </span>
                                    <span className="mt-1.5 line-clamp-2 block text-xs leading-6 text-muted sm:text-sm">
                                        {post.description[locale]}
                                    </span>
                                </span>
                                {locale === "fa" ? (
                                    <ArrowLeft size={19} className="shrink-0 self-end text-accent/80 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
                                ) : (
                                    <ArrowRight size={19} className="shrink-0 self-end text-accent/80 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                                )}
                            </Link>
                        ))}
                    </div>
                </div>

                <Link
                    href={`/blog/${featuredPost.slug}`}
                    className="group relative order-1 block min-h-80 min-w-0 overflow-hidden rounded-card border border-accent/20 bg-panel shadow-lg shadow-black/20 transition-colors duration-500 hover:border-accent/50 lg:order-1 lg:min-h-105"
                >
                    <Image
                        src={realCaseImageByPost[featuredPost.slug] ?? featuredPost.coverImage}
                        alt=""
                        fill
                        priority={false}
                        sizes="(min-width: 1024px) 58vw, 100vw"
                        className="object-cover transition-transform duration-1000 ease-out group-hover:scale-105"
                    />
                    <span className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-black/5" aria-hidden="true" />
                    <span className="absolute inset-0 bg-gradient-to-br from-accent/15 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover:opacity-100" aria-hidden="true" />
                    <span className="absolute inset-x-0 bottom-0 flex flex-col items-start p-5 text-start sm:p-8 lg:p-9">
                        <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-accent/45 bg-black/35 px-3 py-1.5 text-xs font-semibold tracking-wide text-accent backdrop-blur-md sm:text-sm">
                            <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_var(--color-accent)]" aria-hidden="true" />
                            {t("featuredCategory")}
                        </span>
                        <span className="flex w-full items-end justify-between gap-4">
                            <span>
                                <span className="block text-2xl font-bold leading-relaxed text-white transition-colors group-hover:text-accent sm:text-3xl lg:text-4xl">
                                    {featuredPost.title[locale]}
                                </span>
                                <span className="mt-2 line-clamp-2 block max-w-2xl text-sm leading-7 text-white/75 sm:text-base">
                                    {featuredPost.description[locale]}
                                </span>
                            </span>
                            <span className="mb-1 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-accent/55 bg-black/25 text-accent transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-background group-hover:shadow-[0_0_24px_color-mix(in_srgb,var(--color-accent)_40%,transparent)]">
                                {locale === "fa" ? <ArrowLeft size={20} aria-hidden="true" /> : <ArrowRight size={20} aria-hidden="true" />}
                            </span>
                        </span>
                    </span>
                    <span className="pointer-events-none absolute inset-3 rounded-[calc(var(--radius-card)-0.25rem)] border border-white/10 transition-colors group-hover:border-accent/30" aria-hidden="true" />
                </Link>
            </div>
            {!full && <div className="action-row mt-6">
                <Link href="/horizon" className={sectionActionClass}>
                    <SectionAction>{t("viewAll")}</SectionAction>
                </Link>
            </div>}
        </section>
    );
}
