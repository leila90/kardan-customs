import type {ReactNode} from "react";

type SectionHeadingProps = {
    id: string;
    title: string;
    brand: string;
    children?: ReactNode;
};

export default function SectionHeading({id, title, brand, children}: SectionHeadingProps) {
    return (
        <header className="motion-part space-y-5">
            <div className="flex items-center gap-3 sm:gap-6">
                <h2 id={id} className="heading-1 min-w-0 text-foreground">{title}</h2>
                <span aria-hidden="true" className="section-rule flex-1" />
                <span className="shrink-0 text-sm font-bold text-foreground sm:text-lg">{brand}</span>
            </div>
            {children}
        </header>
    );
}
