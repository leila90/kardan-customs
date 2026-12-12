import {getTranslations} from "next-intl/server";
import Title from "@/components/ui/title";
import SolutionsCard from "@/components/ui/cards/solution-card";
import SolutionIcon, {type SolutionIconName} from "./solution-icon";
import MotionSection from "@/components/ui/motion-section";

/** Icons are presentation; localized titles and descriptions live in messages. */
const solutionIcons: readonly SolutionIconName[] = [
    "trade-consulting",
    "imports",
    "exports",
    "customs",
    "suppliers",
    "order-transfers",
    "logistics",
    "compliance",
];

export default async function Solutions() {
    const t = await getTranslations("Solutions");
    const items = (t.raw("items") as { title: string; desc: string }[])
        .filter((item) => item.title?.trim() && item.desc?.trim() && !/[?؟]{2,}/.test(`${item.title}${item.desc}`))
        .slice(0, 8);

    return (
        <MotionSection id="solutions" className="solutions-section section-inset section-stack bg-transparent">
            <Title brand={t("brand")} title={t("title")} subTitle={t("subTitle")} description={t("description")}/>
            <div className="solutions-grid mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:gap-5">
                {items.map((item, i) => (
                    <div key={item.title} className="solutions-tile motion-part flex">
                        <SolutionsCard
                            title={item.title}
                            desc={item.desc}
                            icon={solutionIcons[i] && <SolutionIcon name={solutionIcons[i]} />}
                        />
                    </div>
                ))}
            </div>
        </MotionSection>
    );
}
