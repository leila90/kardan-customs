import MotionSection from "@/components/ui/motion-section";
import {getTranslations} from "next-intl/server";
import Title from "@/components/ui/title";
import CooperationTimeline, {type CooperationStep} from "./cooperation-timeline";

export default async function CooperationPathSection() {
    const t = await getTranslations("CooperationPathSection");
    const steps = t.raw("steps") as CooperationStep[];

    return (
        <MotionSection
            id="cooperation"
            aria-label={t("title")}
            className="cooperation-section section-inset section-stack-spacious py-10 sm:py-14"
            trackVisibility
        >
            <Title
                brand={t("brand")}
                title={t("title")}
                subTitle={`${t("titleBefore")} ${t("titleAccent")}`}
                description={t("overview")}
            />
            <CooperationTimeline steps={steps} />
        </MotionSection>
    );
}
