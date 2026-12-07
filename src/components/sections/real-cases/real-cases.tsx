import MotionSection from "@/components/ui/motion-section";
import {ArrowRight} from "lucide-react";
import {getTranslations} from "next-intl/server";
import SectionHeading from "@/components/ui/section-heading";

const referencePhotos = ["customs", "car", "trucks"] as const;
type ReferencePhoto = (typeof referencePhotos)[number];

type CaseText = {
    title: string;
    desc: string;
};

function CaseCard({item, photo}: {item: CaseText; photo: ReferencePhoto}) {
    return (
        <article className="case-study motion-part flex h-full flex-col overflow-hidden">
            <div className="case-study-media relative overflow-hidden">
                <div aria-hidden="true" className="case-reference-photo" data-photo={photo} />
            </div>
            <div className="space-y-3 p-5 sm:p-6">
                <h3 className="section-label text-lg font-bold text-foreground sm:text-xl">{item.title}</h3>
                <p className="leading-relaxed text-secondary-text">{item.desc}</p>
            </div>
        </article>
    );
}

export default async function RealCases() {
    const t = await getTranslations("RealCases");
    const featured = t.raw("referenceCases") as Record<ReferencePhoto, CaseText>;

    return (
        <MotionSection id="case-studies" aria-labelledby="cases-title" className="section-inset section-stack-spacious py-10 sm:py-14">
            <SectionHeading id="cases-title" title={t("title")} brand={t("shortBrand")}>
                <p className="section-lead text-xl font-bold text-foreground sm:text-2xl">{t("introTitle")}</p>
                <p className="text-secondary-text">{t("introDescription")}</p>
            </SectionHeading>

            <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {referencePhotos.map((photo) => <CaseCard key={photo} item={featured[photo]} photo={photo} />)}
            </div>
            <div className="action-row mt-6">
                <a href="#knowledge" className="inline-flex items-center gap-3 font-semibold text-foreground hover:text-gold">
                    {t("button")}
                    <ArrowRight aria-hidden="true" className="size-5 text-accent rtl:rotate-180" />
                </a>
            </div>
        </MotionSection>
    );
}
