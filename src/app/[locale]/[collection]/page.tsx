import {notFound} from "next/navigation";
import {getTranslations} from "next-intl/server";
import {absoluteUrl, buildLanguageAlternates, type SiteLocale} from "@/lib/site-config";
import WhyKardanSection from "@/components/sections/why/why-kardan-section";
import RealCases from "@/components/sections/real-cases/real-cases";
import TradeHorizon from "@/components/sections/trade-horizon/trade-horizon";
import KnowledgePreview from "@/components/sections/knowledge-preview/knowledge-preview";

const collections = {
    about: {component: WhyKardanSection, key: "about"},
    "case-studies": {component: RealCases, key: "cases"},
    horizon: {component: TradeHorizon, key: "horizon"},
    knowledge: {component: KnowledgePreview, key: "knowledge"},
};
type Params = {params: Promise<{locale: SiteLocale; collection: string}>};

function resolve(slug: string) {
    if (!Object.hasOwn(collections, slug)) notFound();
    return collections[slug as keyof typeof collections];
}

export async function generateMetadata({params}: Params) {
    const {locale, collection} = await params;
    const t = await getTranslations("Navbar");
    const title = t(resolve(collection).key);
    const canonical = absoluteUrl(collection, locale);
    return {
        title, alternates: {canonical, languages: buildLanguageAlternates(collection)},
        openGraph: {title, url: canonical},
        robots: {index: collection !== "horizon"},
    };
}

export default async function CollectionPage({params}: Params) {
    const {collection} = await params;
    const Section = resolve(collection).component;
    return <main className="pt-24"><Section full /></main>;
}
