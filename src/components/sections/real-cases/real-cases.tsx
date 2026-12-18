import {Link} from "@/i18n/navigation";
import SectionAction, {sectionActionClass} from "@/components/ui/section-action";
import MotionSection from "@/components/ui/motion-section";
import {getTranslations} from "next-intl/server";
import Title from "@/components/ui/title";
import RealCasesCarousel from "./real-cases-carousel";

type CaseItem = {title: string; desc: string; image: string};

export default async function RealCases({full = false}: {full?: boolean}) {
    const t = await getTranslations("RealCases");
    const cards = t.raw("items") as CaseItem[];

    return (
        <MotionSection id="real-cases" aria-labelledby="cases-title" className="section-inset section-stack py-10 sm:py-14">
            <Title brand={t("title")} title={t("title")} subTitle={t("introTitle")} description={t("introDescription")}/>
            <div className="mt-10"><RealCasesCarousel items={cards} paginationLabel={t("paginationLabel")} /></div>
            {!full && <div className="action-row mt-6">
                <Link href="/case-studies" className={sectionActionClass}>
                    <SectionAction>{t("button")}</SectionAction>
                </Link>
            </div>}
        </MotionSection>
    );
}
