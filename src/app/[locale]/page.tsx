import {hasLocale} from "next-intl";
import {notFound} from "next/navigation";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {routing} from "@/i18n/routing";
import {pageMetadata} from "@/lib/page-metadata";
import ContactUs from "@/components/sections/contact/contact-us";
import PreActionConversation from "@/components/sections/pre-action-conversation/pre-action-conversation";
import Solutions from "@/components/sections/solutions/solutions";
import Hero from "@/components/sections/hero/hero";
import RealCases from "@/components/sections/real-cases/real-cases";
import ExperienceSection from "@/components/sections/experience/experience-section";
import CooperationPathSection from "@/components/sections/cooperation/cooperation-path-section";
import WhyKardanSection from "@/components/sections/why/why-kardan-section";
import KnowledgePreview from "@/components/sections/knowledge-preview/knowledge-preview";
import TradeHorizon from "@/components/sections/trade-horizon/trade-horizon";

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props) {
    const {locale} = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const t = await getTranslations({locale, namespace: "Metadata"});
    const metadata = pageMetadata({locale, title: t("defaultTitle"), description: t("description")});
    return {...metadata, title: {absolute: t("defaultTitle")}};
}

export default async function Home({params}: Props) {
    const {locale} = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    setRequestLocale(locale);
    return (
        <main>
            <Hero />
            <PreActionConversation />
            <Solutions />
            <ExperienceSection />
            <CooperationPathSection />
            <WhyKardanSection />
            <RealCases />
            <TradeHorizon />
            <KnowledgePreview />
            <ContactUs />
        </main>
    );
}
