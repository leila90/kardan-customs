"use client";

import {useEffect, useRef, type ComponentPropsWithoutRef} from "react";

type MotionSectionProps = ComponentPropsWithoutRef<"section"> & {
    trackVisibility?: boolean;
};

export default function MotionSection({className, children, trackVisibility = false, ...props}: MotionSectionProps) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = ref.current;
        if (!section || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (trackVisibility) section.toggleAttribute("data-in-view", entry.isIntersecting);
            if (!entry.isIntersecting) return;
            section.dataset.entered = "true";
            if (!trackVisibility) observer.disconnect();
        }, {rootMargin: "0px 0px -15% 0px"});

        observer.observe(section);
        return () => observer.disconnect();
    }, [trackVisibility]);

    return (
        <section {...props} className={`motion-section ${className ?? ""}`} ref={ref}>
            {children}
        </section>
    );
}
