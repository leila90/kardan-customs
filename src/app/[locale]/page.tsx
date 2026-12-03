import ContactUs from "@/components/sections/contact/contact-us";
import HeroFooter from "@/components/sections/footer/hero-footer";
import ExperienceDomains from "@/components/sections/experience-domains/experience-domains";
import KnowledgePreview from "@/components/sections/knowledge-preview/knowledge-preview";
import PreActionConversation from "@/components/sections/pre-action-conversation/pre-action-conversation";
import RouteCta from "@/components/sections/route-cta/route-cta";
import Solutions from "@/components/sections/solutions/solutions";
import Hero from "@/components/sections/hero/hero";
import RealCases from "@/components/sections/real-cases/real-cases";
import ExperienceSection from "@/components/sections/experience/experience-section";
import CooperationPathSection from "@/components/sections/cooperation/cooperation-path-section";
import CooperationPathInteractive from "@/components/sections/cooperation/cooperation-path-interactive";
import WhyKardanSection from "@/components/sections/why/why-kardan-section";

export default function Home() {
    return (
        <>
            <Hero />
            <HeroFooter />
            <PreActionConversation />
            <Solutions />
            <ExperienceSection />
            <ExperienceDomains />
            <CooperationPathSection />
            <WhyKardanSection />
            <RealCases />
            <RouteCta />
            <ContactUs />
        </>
    );
}
