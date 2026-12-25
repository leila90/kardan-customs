import {hasLocale} from "next-intl";
import {notFound} from "next/navigation";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {routing} from "@/i18n/routing";
import {pageMetadata} from "@/lib/page-metadata";
import {collectionPages, collectionSlugs, type CollectionSlug} from "@/lib/site-pages";
import WhyKardanSection from "@/components/sections/why/why-kardan-section";
import RealCases from "@/components/sections/real-cases/real-cases";
import TradeHorizon from "@/components/sections/trade-horizon/trade-horizon";
import KnowledgePreview from "@/components/sections/knowledge-preview/knowledge-preview";

const sections = {about: WhyKardanSection, "case-studies": RealCases, horizon: TradeHorizon, knowledge: KnowledgePreview};
type Params = {params: Promise<{locale: string; collection: string}>};

export function generateStaticParams() {
    return collectionSlugs.map((collection) => ({collection}));
}

async function resolve(params: Params["params"]) {
    const {locale, collection} = await params;
    if (!hasLocale(routing.locales, locale) || !Object.hasOwn(collectionPages, collection)) notFound();
    return {locale, slug: collection as CollectionSlug};
}

export async function generateMetadata({params}: Params) {
    const {locale, slug} = await resolve(params);
    const t = await getTranslations({locale, namespace: "CollectionPages"});
    return pageMetadata({
        locale, path: slug, title: t(`${slug}.title`), description: t(`${slug}.description`),
        ...collectionPages[slug],
    });
}

export default async function CollectionPage({params}: Params) {
    const {locale, slug} = await resolve(params);
    setRequestLocale(locale);
    const t = await getTranslations("CollectionPages");
    const Section = sections[slug];
    return (
        <main className="pt-24">
            <header className="section-inset pt-8 pb-4">
                <h1 className="heading-1 text-foreground">{t(`${slug}.title`)}</h1>
                <p className="mt-4 max-w-3xl leading-relaxed text-muted">{t(`${slug}.description`)}</p>
            </header>
            <Section full />
        </main>
    );
}
