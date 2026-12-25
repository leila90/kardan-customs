import Image from "next/image";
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
            <Title id="cases-title" brand={t("title")} title={t("title")} subTitle={t("introTitle")} description={t("introDescription")}/>
            <div className="mt-10">
                {full ? (
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {cards.map(({title, desc, image}) => (
                            <article key={title} className="ui-card overflow-hidden">
                                <div className="relative aspect-video">
                                    <Image src={image} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover" />
                                </div>
                                <div className="p-5">
                                    <h3 className="heading-3 text-foreground">{title}</h3>
                                    <p className="mt-2 text-muted">{desc}</p>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : <RealCasesCarousel items={cards} paginationLabel={t("paginationLabel")} />}
            </div>
            {!full && <div className="action-row mt-6">
                <Link href="/case-studies" className={sectionActionClass}>
                    <SectionAction>{t("button")}</SectionAction>
                </Link>
            </div>}
        </MotionSection>
    );
}
