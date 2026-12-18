"use client";

import {useCallback, useEffect, useId, useRef, useState} from "react";

type CaseItem = {title: string; desc: string; image: string; imagePosition?: string; sprite?: boolean};

export default function RealCasesCarousel({items, paginationLabel}: {items: CaseItem[]; paginationLabel: string}) {
    const id = useId();
    const track = useRef<HTMLDivElement>(null);
    const [activeIndex, setActiveIndex] = useState(0);
    const [itemsPerPage, setItemsPerPage] = useState(1);
    const [expandedCard, setExpandedCard] = useState<number | null>(null);
    const [paused, setPaused] = useState(false);
    const pageCount = Math.ceil(items.length / itemsPerPage);

    const goTo = useCallback((page: number) => {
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
    }, [itemsPerPage, pageCount]);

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
        if (paused || expandedCard !== null || pageCount < 2 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        const timer = window.setInterval(() => goTo((activeIndex + 1) % pageCount), 4500);
        return () => window.clearInterval(timer);
    }, [activeIndex, pageCount, paused, expandedCard, goTo]);

    return <div className="real-cases-carousel" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocusCapture={() => setPaused(true)} onBlurCapture={(event) => {if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);}}>
        <div className="real-cases-track" ref={track} onScroll={() => setExpandedCard(null)}>
            {items.map((item, index) => {
                const expanded = expandedCard === index;
                const cardId = `${id}-${index}`;
                return (
                    <article
                        key={item.title}
                        className={`real-case-card${expanded ? " is-expanded" : ""}`}
                        onPointerEnter={event => {
                            if (event.pointerType === "mouse" && window.matchMedia("(any-hover: hover)").matches) {
                                setExpandedCard(index);
                            }
                        }}
                        onPointerLeave={event => {
                            if (event.pointerType === "mouse") setExpandedCard(null);
                        }}
                        onClick={event => {
                            // A tap on the text may blur the button before the click arrives.
                            const toggle = event.target instanceof HTMLButtonElement;
                            setExpandedCard(toggle && !expanded ? index : null);
                        }}
                        onBlur={event => {
                            if (!event.currentTarget.contains(event.relatedTarget)) setExpandedCard(null);
                        }}
                        onKeyDown={event => {
                            if (event.key === "Escape") setExpandedCard(null);
                        }}
                    >
                        <div
                            className={`real-case-image${item.sprite ? " real-case-image-sprite" : ""}`}
                            style={{backgroundImage: `url("${item.image}")`, backgroundPosition: item.imagePosition}}
                        />
                        <button
                            type="button"
                            className="real-case-toggle"
                            aria-labelledby={`${cardId}-title`}
                            aria-controls={`${cardId}-details`}
                            aria-expanded={expanded}
                        />
                        <div className="real-case-overlay">
                            <h3 id={`${cardId}-title`}>{item.title}</h3>
                            <p id={`${cardId}-details`} aria-hidden={!expanded}>{item.desc}</p>
                        </div>
                    </article>
                );
            })}
        </div>
        <div className="real-cases-pagination" role="group" aria-label={paginationLabel}>
            {Array.from({length: pageCount}, (_, page) => <button key={`page-${page}`} type="button" aria-label={`${paginationLabel} ${page + 1}`} aria-current={activeIndex === page ? "true" : undefined} onClick={() => goTo(page)}>
                <span className={activeIndex === page ? "is-active" : ""}/>
            </button>)}
        </div>
    </div>;
}
