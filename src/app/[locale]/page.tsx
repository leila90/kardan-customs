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

export default function Home() {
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
