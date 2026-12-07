"use client";

import {useEffect, useRef, type ComponentPropsWithoutRef} from "react";

export default function MotionSection({className, children, ...props}: ComponentPropsWithoutRef<"section">) {
    const ref = useRef<HTMLElement>(null);

    useEffect(() => {
        const section = ref.current;
        if (!section || !("IntersectionObserver" in window)) return;

        const observer = new IntersectionObserver(([entry]) => {
            if (!entry.isIntersecting) return;
            section.dataset.entered = "true";
            observer.disconnect();
        }, {rootMargin: "0px 0px -15% 0px"});

        observer.observe(section);
        return () => observer.disconnect();
    }, []);

    return (
        <section {...props} className={`motion-section ${className ?? ""}`} ref={ref}>
            {children}
        </section>
    );
}
