"use client";

import Image from "next/image";
import {useId, useRef, useState, type KeyboardEvent} from "react";
import {
    BadgeCheck, Barrel, CarFront, Cog, Cpu, Cylinder,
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
    isRtl: boolean;
    label: string;
};

export default function ExperienceInteractive({items, isRtl, label}: Props) {
    const [activeIndex, setActiveIndex] = useState(0);
    const id = useId();
    const tabs = useRef<Array<HTMLButtonElement | null>>([]);
    const count = items.length;

    if (!count) return null;

    function handleTabKey(event: KeyboardEvent<HTMLButtonElement>, index: number) {
        const forward = isRtl ? -1 : 1;
        const grid = event.currentTarget.parentElement;
        const columns = grid ? getComputedStyle(grid).gridTemplateColumns.split(" ").length : count;
        let next: number;
        switch (event.key) {
            case "ArrowRight": next = index + forward; break;
            case "ArrowLeft": next = index - forward; break;
            case "ArrowDown": next = index + columns; break;
            case "ArrowUp": next = index - columns; break;
            case "Home": next = 0; break;
            case "End": next = count - 1; break;
            default: return;
        }
        event.preventDefault();
        next = (next + count) % count;
        setActiveIndex(next);
        tabs.current[next]?.focus();
    }

    return (
        <div className={styles.stage}>
            <div className={styles.dock} role="tablist" aria-label={label}>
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
                            onClick={() => setActiveIndex(index)}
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
                                               sizes="(min-width: 1900px) 1024px, (min-width: 960px) 54vw, 92vw"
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
    );
}
