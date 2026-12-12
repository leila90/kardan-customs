import type {ReactNode} from "react";

type SolutionsCardProps = {
    title: string;
    desc: string;
    icon: ReactNode;
};

/** Single feature tile. Kept dumb/reusable so it can appear in other sections later. */
export default function SolutionsCard({title, desc, icon}: SolutionsCardProps) {
    return (
        <div className="solutions-card flex h-full w-full flex-col items-center px-5 py-7 text-center">
            <div className={"flex justify-center"}>
                <div
                    className="solutions-icon flex h-16 w-16 shrink-0 items-center justify-center ui-card bg-cream/5">
                    {icon}
                </div>
            </div>
            <h4 className="pt-5 font-bold text-accent">{title}</h4>
            <h6 className="sub-heading-1 mt-1 pt-2 text-secondary-text">{desc}</h6>
        </div>
    );
}
