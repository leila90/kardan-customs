import Image from "next/image";

type WhyUsCardProps = {
    title: string;
    desc: string;
    icon: string;
};

/** Single feature tile. Kept dumb/reusable so it can appear in other sections later. */
export default function SolutionsCard({ title, desc, icon }: WhyUsCardProps) {
    return (
        <div className="ui-card m-2 flex cursor-pointer gap-4 p-4 sm:m-3 sm:p-5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-control bg-accent/10">
                <Image src={icon} alt="" width={28} height={28} aria-hidden="true" />
            </div>
            <div>
                <h4 className="font-bold text-foreground">{title}</h4>
                <h6 className="sub-heading-1 mt-1 text-secondary-text">{desc}</h6>
            </div>
        </div>
    );
}
