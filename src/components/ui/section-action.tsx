import type {ReactNode} from "react";
import {ArrowRight} from "lucide-react";

export const sectionActionClass = "group ui-button button-outline button-wide";

export default function SectionAction({children}: {children: ReactNode}) {
    return (
        <>
            {children}
            <ArrowRight
                aria-hidden="true"
                size={17}
                className="shrink-0 ms-5 transition-transform duration-300 rtl:rotate-180 ltr:group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
            />
        </>
    );
}
