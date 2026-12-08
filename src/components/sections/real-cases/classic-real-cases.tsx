import SectionAction, {sectionActionClass} from "@/components/ui/section-action";
import {ArrowRight} from "lucide-react";
import {getTranslations} from "next-intl/server";
import {Link} from "@/i18n/navigation";
import {RealCasesCard} from "@/components/ui/cards/real_cases_card";
import Title from "@/components/ui/title";

type ClassicCase = {title: string; desc: string; image: string};

export default async function ClassicRealCases() {
    const t = await getTranslations("RealCases");
    const cases = t.raw("items") as ClassicCase[];

    return (
        <section id="knowledge" className="section-inset section-stack scroll-mt-24">
            <Title brand={t("brand")} title={t("title")} />
            <div className="my-10 grid items-center gap-5 sm:my-16 xl:my-25 xl:grid-cols-4">
                <div className="grid gap-5 md:grid-cols-2 xl:col-span-3 xl:grid-cols-4">
                    {cases.map(({title, desc, image}) => (
                        <RealCasesCard key={title} title={title} description={desc} image={image} imageAlt="" href="#contactUs" />
                    ))}
                </div>
                <div className="action-row">
                    <Link href="/blog" className={sectionActionClass}>
                        <SectionAction>{t("button")}</SectionAction>
                    </Link>
                </div>
            </div>
        </section>
    );
}
