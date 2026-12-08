import MotionSection from "@/components/ui/motion-section";
import {getTranslations} from "next-intl/server";
import SectionHeading from "@/components/ui/section-heading";
import CooperationTimeline, {type CooperationStep} from "./cooperation-timeline";

export default async function CooperationPathSection() {
    const t = await getTranslations("CooperationPathSection");
    const steps = t.raw("steps") as CooperationStep[];

    return (
        <MotionSection
            id="cooperation"
            aria-labelledby="cooperation-title"
            className="cooperation-section section-inset section-stack-spacious py-10 sm:py-14"
            trackVisibility
        >
            <SectionHeading id="cooperation-title" title={t("title")} brand={t("shortBrand")}>
                <p className="section-lead text-xl font-bold text-foreground sm:text-2xl">
                    {t("titleBefore")} {t("titleAccent")}
                </p>
                <p className="text-secondary-text">{t("overview")}</p>
            </SectionHeading>
            <CooperationTimeline steps={steps} />
        </MotionSection>
    );
}
