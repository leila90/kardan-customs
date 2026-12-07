import {
    ArrowRight,
    Boxes,
    FileCheck2,
    Globe2,
    PackageCheck,
    Route,
    ShieldCheck,
    BackpackIcon,
    LucideSmartphoneNfc
} from "lucide-react";
import { getTranslations } from "next-intl/server";
import Title from "@/components/ui/title";
import Button from "@/components/ui/button";

const icons = [PackageCheck, FileCheck2, Route, ShieldCheck, Globe2, Boxes, LucideSmartphoneNfc, BackpackIcon];

export default async function ExperienceDomains() {
    const t = await getTranslations("ExperienceDomains");
    const items = t.raw("items") as { title: string; desc: string }[];

    return (
        <section id="experience" className="section-inset section-stack bg-transparent">
            <Title brand={t("brand")} title={t("title")} subTitle={t("subTitle")}/>
                <div className=" mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:mt-16 xl:grid-cols-8 lg:gap-0 ">                    {items.map((item, index) => {
                        const Icon = icons[index] ?? Boxes;

                        return (
                            <div
                                key={item.title}
                                className="group relative overflow-hidden bg-transparent transition-colors duration-500 cursor-pointer min-w-0 px-2 py-4 sm:mx-2 sm:py-5"
                            >
                                {/*<div className="absolute inset-x-0 bottom-0 h-px origin-right scale-x-0 bg-linear-to-l from-accent via-accent/30 to-transparent transition-transform duration-500 group-hover:scale-x-100" />*/}
                                <div className="mb-4 sm:mb-8 flex items-center justify-center">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-card border border-cream/25 bg-cream/6 text-cream transition-all duration-500 group-hover:bg-accent/6 group-hover:text-accent group-hover:border-accent/60 group-hover:shadow-accent">
                                        <Icon size={22} strokeWidth={1.5} />
                                    </div>
                                </div>
                                <h3 className="wrap-break-word text-sm sm:text-base text-center font-semibold text-foreground transition-colors group-hover:text-accent">
                                    {item.title}
                                </h3>

                            </div>
                        );
                    })}
                </div>
            <div className={"action-row my-20"}>
                <Button variant={"ghost"} className={"button-wide"}>
                    {t("button")}
                    <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1 ltr:ml-5 rtl:mr-5 rtl:ml-0 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
                </Button>
            </div>
        </section>
    );
}
