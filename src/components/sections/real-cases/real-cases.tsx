import SectionAction, {sectionActionClass} from "@/components/ui/section-action";
import MotionSection from "@/components/ui/motion-section";
import {getTranslations} from "next-intl/server";
import Title from "@/components/ui/title";
import RealCasesCarousel from "./real-cases-carousel";

type CaseItem = {title: string; desc: string; image: string};

export default async function RealCases() {
    const t = await getTranslations("RealCases");
    const cards = t.raw("items") as CaseItem[];

    return (
        <MotionSection id="case-studies" aria-labelledby="cases-title" className="section-inset section-stack py-10 sm:py-14">
            <Title brand={t("title")} title={t("title")} subTitle={t("introTitle")} description={t("introDescription")}/>
            <div className="mt-10"><RealCasesCarousel items={cards} paginationLabel={t("paginationLabel")} /></div>
            <div className="action-row mt-6">
                <a href="#knowledge" className={sectionActionClass}>
                    <SectionAction>{t("button")}</SectionAction>
                </a>
            </div>
        </MotionSection>
    );
}
