import Image from "next/image";
import {notFound} from "next/navigation";
import {hasLocale} from "next-intl";
import {getTranslations, setRequestLocale} from "next-intl/server";
import Container from "@/components/ui/container";
import {Link} from "@/i18n/navigation";
import {routing} from "@/i18n/routing";
import ArticleJsonLd from "@/components/seo/article-json-ld";
import {getAllSlugs, getPostBySlug, readingMinutes} from "@/lib/blog/posts";
import {pageMetadata} from "@/lib/page-metadata";
import {blogPath} from "@/lib/site-pages";

type Props = {params: Promise<{locale: string; slug: string}>};

export function generateStaticParams() {
    return getAllSlugs().map((slug) => ({slug}));
}

async function resolve(params: Props["params"]) {
    const {locale, slug} = await params;
    const post = getPostBySlug(slug);
    if (!post || !hasLocale(routing.locales, locale)) notFound();
    return {locale, post};
}

export async function generateMetadata({params}: Props) {
    const {locale, post} = await resolve(params);
    return pageMetadata({
        locale, path: `${blogPath}/${post.slug}`, title: post.title[locale],
        description: post.description[locale], image: post.coverImage,
        article: {publishedTime: post.publishedAt, modifiedTime: post.updatedAt},
    });
}

export default async function BlogPostPage({params}: Props) {
    const {locale, post} = await resolve(params);
    setRequestLocale(locale);
    const t = await getTranslations("Blog");
    const formatDate = new Intl.DateTimeFormat(locale === "fa" ? "fa-IR" : "en", {dateStyle: "long", timeZone: "UTC"});
    return (
        <main>
            <Container className="py-16 sm:py-20 lg:py-24">
                <ArticleJsonLd post={post} locale={locale} />
                <article className="mx-auto max-w-3xl">
                    <Link href={`/${blogPath}`} className="mb-6 inline-flex text-sm font-medium text-accent hover:opacity-80">
                        {t("backToList")}
                    </Link>
                    <h1 className="heading-1 text-foreground">{post.title[locale]}</h1>
                    <p className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-sm text-muted">
                        <span>{t("minuteRead", {minutes: readingMinutes(post, locale)})}</span>
                        <span>{t("published")} <time dateTime={post.publishedAt}>{formatDate.format(new Date(post.publishedAt))}</time></span>
                        {post.updatedAt !== post.publishedAt && (
                            <span>{t("updated")} <time dateTime={post.updatedAt}>{formatDate.format(new Date(post.updatedAt))}</time></span>
                        )}
                    </p>
                    <div className="relative mt-8 aspect-video w-full overflow-hidden rounded-card">
                        <Image src={post.coverImage} alt="" fill sizes="(min-width: 1024px) 768px, 100vw"
                               className="object-cover" fetchPriority="high" loading="eager" />
                    </div>
                    <div className="prose-content mt-8 flex flex-col gap-5 text-secondary-text">
                        {post.content[locale].map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                    </div>
                    <section className="mt-8 border-t border-foreground/15 pt-5">
                        <h2 className="heading-3 text-foreground">{t("resources")}</h2>
                        <ul className="mt-3 list-disc space-y-2 ps-5 text-accent">
                            {post.sources.map((source) => <li key={source.url}>
                                <a className="underline" href={source.url}>{source.label[locale]}</a>
                            </li>)}
                        </ul>
                    </section>
                </article>
            </Container>
        </main>
    );
}
