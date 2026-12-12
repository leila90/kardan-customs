"use client";

import {useEffect, useRef, useState} from "react";

type CaseItem = {title: string; desc: string; image: string; imagePosition?: string; sprite?: boolean};

export default function RealCasesCarousel({items, paginationLabel}: {items: CaseItem[]; paginationLabel: string}) {
    const track = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(1);
    const [expandedCard, setExpandedCard] = useState<number | null>(null);
    const [paused, setPaused] = useState(false);
    const pageCount = Math.ceil(items.length / itemsPerPage);

    const goTo = (page: number) => {
        const element = track.current;
        if (element && pageCount > 1) {
            const maxScroll = Math.max(0, element.scrollWidth - element.clientWidth);
            const firstCard = element.children[0] as HTMLElement | undefined;
            const cardWidth = firstCard?.getBoundingClientRect().width ?? 0;
            const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
            const pageOffset = Math.min(maxScroll, page * itemsPerPage * (cardWidth + gap));
            const isRtl = getComputedStyle(element).direction === "rtl";
            element.scrollTo({left: isRtl ? -pageOffset : pageOffset, behavior: "smooth"});
        }
        setActiveIndex(page);
    };

    useEffect(() => {
        const element = track.current;
        if (!element) return;
        const measurePage = () => {
            const first = element.children[0] as HTMLElement | undefined;
            if (!first) return;
            const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
            const perPage = Math.max(1, Math.floor((element.clientWidth + gap) / (first.getBoundingClientRect().width + gap)));
            setItemsPerPage(perPage);
        };
        const updateActive = () => {
            const maxScroll = Math.max(0, element.scrollWidth - element.clientWidth);
            const isRtl = getComputedStyle(element).direction === "rtl";
            const offset = Math.min(maxScroll, Math.max(0, isRtl ? -element.scrollLeft : element.scrollLeft));
            const firstCard = element.children[0] as HTMLElement | undefined;
            const cardWidth = firstCard?.getBoundingClientRect().width ?? 0;
            const gap = Number.parseFloat(getComputedStyle(element).columnGap) || 0;
            const step = itemsPerPage * (cardWidth + gap);
            let currentPage = 0;
            let nearestDistance = Number.POSITIVE_INFINITY;
            for (let page = 0; page < pageCount; page += 1) {
                const pageOffset = Math.min(maxScroll, page * step);
                const distance = Math.abs(offset - pageOffset);
                if (distance < nearestDistance) {
                    nearestDistance = distance;
                    currentPage = page;
                }
            }
            setActiveIndex((current) => current === currentPage ? current : currentPage);
        };
        const resizeObserver = new ResizeObserver(measurePage);
        resizeObserver.observe(element);
        measurePage();
        element.addEventListener("scroll", updateActive, {passive: true});
        updateActive();
        return () => {
            resizeObserver.disconnect();
            element.removeEventListener("scroll", updateActive);
        };
    }, [itemsPerPage, pageCount]);

    useEffect(() => {
        setActiveIndex((current) => Math.min(current, pageCount - 1));
    }, [pageCount]);

    useEffect(() => {
        if (paused || pageCount < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = window.setInterval(() => goTo((activeIndex + 1) % pageCount), 4500);
        return () => window.clearInterval(timer);
    }, [activeIndex, pageCount, paused]);

    return <div className="real-cases-carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => {if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);}}>
        <div className="real-cases-track" ref={track}>
            {items.map((item, index) => <article className={`real-case-card${expandedCard === index ? " is-expanded" : ""}`} key={`${item.title}-${index}`} onClick={() => setExpandedCard((current) => current === index ? null : index)}>
                <div className={`real-case-image${item.sprite ? " real-case-image-sprite" : ""}`} style={{backgroundImage: `linear-gradient(to bottom, rgba(4, 8, 12, .08) 18%, rgba(4, 8, 12, .46) 57%, rgba(4, 8, 12, .96) 100%), url("${item.image}")`, backgroundPosition: item.sprite ? `center, ${item.imagePosition}` : "center"}}>
                    <div className="real-case-overlay">
                        <h3>{item.title}</h3><p>{item.desc}</p>
                    </div>
                </div>
            </article>)}
        </div>
        <div className="real-cases-pagination" role="group" aria-label={paginationLabel}>
            {Array.from({length: pageCount}, (_, page) => <button key={`page-${page}`} type="button" aria-label={`${paginationLabel} ${page + 1}`} aria-current={activeIndex === page ? "true" : undefined} onClick={() => goTo(page)}>
                <span className={activeIndex === page ? "is-active" : ""}/>
            </button>)}
        </div>
    </div>;
}
