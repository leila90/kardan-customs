"use client";

import Image from "next/image";
import {useId, useRef, useState, type KeyboardEvent, type ReactNode} from "react";
import {
    BadgeCheck, Barrel, CarFront, ChevronLeft, ChevronRight, Cog, Cpu, Cylinder,
    FlaskConical, PackageCheck, Pill, PillBottle, Stethoscope,
} from "lucide-react";
import styles from "./experience.module.css";

const categories = {
    pharma: Pill,
    chemicals: FlaskConical,
    technical: Cpu,
    machinery: Cog,
    automotive: CarFront,
    materials: Cylinder,
    petrochemical: Barrel,
    medical: Stethoscope,
} as const;

export type ExperienceItem = {
    id: keyof typeof categories;
    title: string;
    heading: string;
    description: string;
    imageAlt: string;
    tags: string[];
};

type Props = {
    items: ExperienceItem[];
    locale: string;
    labels: {tabs: string; previous: string; next: string};
    heading: ReactNode;
};

export default function ExperienceInteractive({items, locale, labels, heading}: Props) {
    const isRtl = locale === "fa";
    const [activeIndex, setActiveIndex] = useState(0);
    const id = useId();
    const dock = useRef<HTMLDivElement>(null);
    const tabs = useRef<Array<HTMLButtonElement | null>>([]);
    const count = items.length;
    const format = new Intl.NumberFormat(locale, {minimumIntegerDigits: 2});
    const Previous = isRtl ? ChevronRight : ChevronLeft;
    const Next = isRtl ? ChevronLeft : ChevronRight;

    if (!count) return heading;

    function select(index: number, focus = false) {
        const nextIndex = (index + count) % count;
        setActiveIndex(nextIndex);

        const tab = tabs.current[nextIndex];
        const rail = dock.current;
        if (!tab || !rail) return;
        if (focus) tab.focus({preventScroll: true});

        const target = tab.getBoundingClientRect();
        const viewport = rail.getBoundingClientRect();
        const padding = Number.parseFloat(getComputedStyle(rail).paddingInlineStart) || 0;
        if (target.left < viewport.left + padding - 1 || target.right > viewport.right - padding + 1) {
            const offset = (target.left + target.right - viewport.left - viewport.right) / 2;
            const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
            rail.scrollBy({left: offset, behavior: reduceMotion ? "instant" : "smooth"});
        }
    }

    function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
        const forward = isRtl ? -1 : 1;
        switch (event.key) {
            case "ArrowRight": select(index + forward, true); break;
            case "ArrowLeft": select(index - forward, true); break;
            case "Home": select(0, true); break;
            case "End": select(count - 1, true); break;
            default: return;
        }
        event.preventDefault();
    }

    return (
        <>
            <div className={styles.header}>
                {heading}
                <div className={styles.controls}>
                    <div className={styles.counter} role="status" aria-atomic="true">
                        <span className="sr-only">{items[activeIndex].title}</span>
                        <span className={styles.current} aria-hidden="true">{format.format(activeIndex + 1)}</span>
                        <span className={styles.progress} aria-hidden="true">
                            <span style={{insetInlineStart: `${activeIndex / count * 100}%`, inlineSize: `${100 / count}%`}} />
                        </span>
                        <span className={styles.total} aria-hidden="true">{format.format(count)}</span>
                    </div>
                    <div className={styles.arrows}>
                        <button type="button" className={styles.arrow} aria-label={labels.previous}
                                onClick={() => select(activeIndex - 1)} disabled={count < 2}>
                            <Previous size={21} strokeWidth={1.7} aria-hidden="true" />
                        </button>
                        <button type="button" className={`${styles.arrow} ${styles.next}`} aria-label={labels.next}
                                onClick={() => select(activeIndex + 1)} disabled={count < 2}>
                            <Next size={21} strokeWidth={1.7} aria-hidden="true" />
                        </button>
                    </div>
                </div>
            </div>

            <div className={styles.stage}>
                <div className={styles.dock} role="tablist" aria-label={labels.tabs} ref={dock}>
                    {items.map((item, index) => {
                        const selected = index === activeIndex;
                        return (
                            <button
                                key={item.id}
                                type="button"
                                role="tab"
                                id={`${id}-tab-${item.id}`}
                                aria-controls={`${id}-panel-${item.id}`}
                                aria-selected={selected}
                                tabIndex={selected ? 0 : -1}
                                ref={(node) => { tabs.current[index] = node; }}
                                className={styles.tab}
                                onClick={() => select(index)}
                                onKeyDown={(event) => handleTabKey(event, index)}
                            >
                                <Image src={`/images/experience/showcase/${item.id}-icon.webp`} alt="" aria-hidden="true"
                                       width={160} height={128}
                                       unoptimized className={styles.tabIcon} />
                                <span>{item.title}</span>
                            </button>
                        );
                    })}
                </div>

                <div className={styles.panels}>
                    {items.map((item, index) => {
                        const active = index === activeIndex;
                        const Icon = categories[item.id];
                        const tagIcons = [item.id === "pharma" ? PillBottle : Icon, BadgeCheck, PackageCheck];

                        return (
                            <article
                                key={item.id}
                                id={`${id}-panel-${item.id}`}
                                role="tabpanel"
                                aria-labelledby={`${id}-tab-${item.id}`}
                                hidden={!active}
                                tabIndex={0}
                                className={styles.panel}
                            >
                                {active && (
                                    <>
                                        <div className={styles.media} data-industry={item.id}>
                                            <Image src={`/images/experience/showcase/${item.id}.webp`} alt={item.imageAlt} fill
                                                   sizes="(min-width: 1900px) 1024px, (min-width: 900px) 54vw, 92vw"
                                                   className={styles.artwork} />
                                        </div>
                                        <div className={styles.copy}>
                                            <div className={styles.eyebrow}>
                                                <span className={styles.categoryIcon}><Icon size={28} strokeWidth={1.65} aria-hidden="true" /></span>
                                                <span>{item.title}</span>
                                                <span className={styles.eyebrowLine} aria-hidden="true" />
                                            </div>
                                            <h3>{item.heading}</h3>
                                            <p>{item.description}</p>
                                            <ul className={styles.tags}>
                                                {item.tags.map((tag, tagIndex) => {
                                                    const TagIcon = tagIcons[tagIndex] ?? Icon;
                                                    return <li key={tag}><TagIcon size={19} strokeWidth={1.65} aria-hidden="true" />{tag}</li>;
                                                })}
                                            </ul>
                                        </div>
                                    </>
                                )}
                            </article>
                        );
                    })}
                </div>
            </div>
        </>
    );
}
