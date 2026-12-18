import SectionAction, {sectionActionClass} from "@/components/ui/section-action";
import {ArrowRight} from "lucide-react";
import {getTranslations} from "next-intl/server";
import Title from "@/components/ui/title";
import ClassicCooperationSteps, {type ClassicCooperationStep} from "./classic-cooperation-steps";

export default async function ClassicCooperationSection() {
    const t = await getTranslations("CooperationPathSection");
    const steps = t.raw("steps") as ClassicCooperationStep[];

    return (
        <section id="cooperation-classic" className="section-inset section-stack-spacious">
            <Title brand={t("brand")} title={t("title")} />
            <div className="py-10 sm:py-20">
                <div className="mb-12 max-w-3xl sm:mb-16">
                    <h2 className="text-3xl font-semibold leading-relaxed tracking-tight sm:text-4xl lg:text-5xl">
                        {t("titleBefore")} <span className="text-accent">{t("titleAccent")}</span>
                    </h2>
                    <p className="mt-5 max-w-2xl text-sm leading-8 text-muted sm:text-base">{t("description")}</p>
                </div>
                <ClassicCooperationSteps steps={steps} />
                <div className="action-row mt-10">
                    <a href="#work-with-kardan" className={sectionActionClass}>
                        <SectionAction>{t("cta")}</SectionAction>
                    </a>
                </div>
            </div>
        </section>
    );
}
