import ClassicCooperationSection from "@/components/sections/cooperation/classic-cooperation-section";
import ClassicRealCases from "@/components/sections/real-cases/classic-real-cases";
import RouteCta from "@/components/sections/route-cta/route-cta";
import ClassicContactSection from "@/components/sections/contact/classic-contact-section";
import ContactUs from "@/components/sections/contact/contact-us";
import ExperienceDomains from "@/components/sections/experience-domains/experience-domains";
import PreActionConversation from "@/components/sections/pre-action-conversation/pre-action-conversation";
import Solutions from "@/components/sections/solutions/solutions";
import Hero from "@/components/sections/hero/hero";
import RealCases from "@/components/sections/real-cases/real-cases";
import ExperienceSection from "@/components/sections/experience/experience-section";
import CooperationPathSection from "@/components/sections/cooperation/cooperation-path-section";
import WhyKardanSection from "@/components/sections/why/why-kardan-section";
import KnowledgePreview from "@/components/sections/knowledge-preview/knowledge-preview";
import TradeHorizon from "@/components/sections/trade-horizon/trade-horizon";

export default function Home() {
    return (
        <>
            <Hero />
            <PreActionConversation />
            <Solutions />
            <ExperienceSection />
                <CooperationPathSection />
            {/*<ExperienceDomains />*/}
            {/*<ClassicCooperationSection />*/}
            <WhyKardanSection />
            {/*<ClassicRealCases />*/}
            {/*<RouteCta />*/}
            {/*<ClassicContactSection />*/}
            <RealCases />
            <TradeHorizon />
            <KnowledgePreview />
            <ContactUs />
        </>
    );
}
