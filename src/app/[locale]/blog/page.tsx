import {hasLocale} from "next-intl";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import Container from "@/components/ui/container";
import BlogHeader from "@/components/sections/blog/blog-header";
import BlogList from "@/components/sections/blog/blog-list";
import {routing} from "@/i18n/routing";
import {getAllPosts} from "@/lib/blog/posts";
import {pageMetadata} from "@/lib/page-metadata";
import {blogPath} from "@/lib/site-pages";

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props) {
    const {locale} = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const t = await getTranslations({locale, namespace: "Blog"});
    return pageMetadata({locale, path: blogPath, title: t("metaTitle"), description: t("metaDescription")});
}

export default async function BlogPage({params}: Props) {
    const {locale} = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    setRequestLocale(locale);
    const t = await getTranslations("Blog");

    return (
        <main>
            <Container className="py-16 sm:py-20 lg:py-24">
                <BlogHeader heading={t("heading")} subheading={t("subheading")} />
                <BlogList
                    posts={getAllPosts()}
                    locale={locale}
                    readMoreLabel={t("readMore")}
                    minuteReadLabel={(minutes) => t("minuteRead", {minutes})}
                    emptyLabel={t("empty")}
                />
            </Container>
        </main>
    );
}
