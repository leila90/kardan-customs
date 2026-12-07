"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { useId, useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export type ExperienceItem = {
    id: string;
    number: string;
    title: string;
    eyebrow: string;
    heading: string;
    description: string;
    image: string;
    imageAlt: string;
    tags: string[];
    action: string;
};

type Props = {
    items: ExperienceItem[];
};

export default function ExperienceInteractive({ items }: Props) {
    const locale = useLocale();
    const direction = locale === "fa" ? "rtl" : "ltr";
    const [activeIndex, setActiveIndex] = useState(0);
    const panelId = useId();
    const desktopPanelId = `${panelId}-desktop`;
    const activeItem = items[activeIndex] ?? items[0];

    if (!activeItem) return null;

    const panelClass = "ui-card shadow-lg min-w-0 overflow-hidden";
    const details = (
        <>
            <div className="relative h-52 rounded-control m-5 overflow-hidden bg-black/20 sm:h-64 lg:experience-media">
                <Image
                    key={activeItem.id}
                    src={activeItem.image}
                    alt={activeItem.imageAlt}
                    fill
                    sizes="(max-width: 1023px) 100vw, 48vw"
                    unoptimized
                    priority={activeIndex === 0}
                    className="experience-image object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-black/5" />
                <span className="absolute end-4 top-4 rounded-pill border border-white/20 bg-black/30 px-3 py-1 text-caption tracking-widest text-white/85 backdrop-blur-md">
                    {activeItem.number} / {new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 }).format(items.length)}
                </span>
            </div>

            <div key={`${activeItem.id}-content`} className="experience-copy flex flex-col p-5 sm:p-6 lg:p-5 xl:p-6">
                <p className="mb-1 text-sm font-medium text-accent">
                    {activeItem.eyebrow}
                </p>
                <h3 className="text-xl font-bold leading-relaxed text-foreground sm:text-2xl">
                    {activeItem.heading}
                </h3>
                <p className="mt-2 text-sm leading-8 text-muted sm:text-base">
                    {activeItem.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                    {activeItem.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-pill border border-accent/45 px-3 py-1.5 text-xs text-foreground/90 transition-colors duration-300 hover:border-accent hover:bg-accent/10"
                        >
                            {tag}
                        </span>
                    ))}
                </div>
                <div className="action-row">
                    <Link
                        href="/contact"
                        className="group flex w-fit items-center gap-3 pt-6 text-sm text-foreground transition-colors hover:text-accent"
                    >
                        <span>{activeItem.action}</span>
                        <ArrowRight
                            size={19}
                            className="text-accent rtl:rotate-180 transition-transform duration-300 group-hover:translate-x-1 rtl:group-hover:-translate-x-1"
                        />
                    </Link>
                </div>
            </div>
        </>
    );

    return (
        <div className="grid min-w-0 grid-cols-1 gap-5 p-3 sm:p-5 lg:grid-cols-2 lg:gap-6 lg:p-4 xl:p-5" dir={direction}>
            <nav className="min-w-0" aria-label={locale === "fa" ? "انتخاب حوزه‌های تجربه" : "Choose an industry"}>

                <div className="flex flex-col gap-2">
                    {items.map((item, index) => {
                        const selected = item.id === activeItem.id;
                        const mobilePanelId = `${panelId}-${item.id}`;

                        return (
                            <div key={item.id} className="min-w-0">
                                <button
                                    type="button"
                                    onClick={(event) => {
                                        const button = event.currentTarget;
                                        setActiveIndex(index);
                                        requestAnimationFrame(() => {
                                            const headerBottom = document.querySelector("header")?.getBoundingClientRect().bottom ?? 0;
                                            const inlinePanel = button.nextElementSibling;
                                        if (inlinePanel?.getClientRects().length && button.getBoundingClientRect().top < headerBottom) {
                                                button.scrollIntoView({ block: "start" });
                                            }
                                        });
                                    }}
                                    aria-pressed={selected}
                                    aria-controls={`${mobilePanelId} ${desktopPanelId}`}
                                    className="ui-selection group relative grid scroll-mt-24 min-h-14 w-full experience-selector items-center gap-2 px-3 py-3 text-start sm:min-h-16 sm:px-4"
                                >
                                    <span className={`text-sm font-semibold transition-colors ${selected ? "text-accent" : "text-muted"}`}>
                                        {item.number}
                                    </span>
                                    <span className={`min-w-0 text-sm font-semibold leading-7 transition-colors sm:text-base ${selected ? "text-foreground" : "text-foreground/90"}`}>
                                        {item.title}
                                    </span>
                                    <ArrowRight
                                        size={19}
                                        strokeWidth={1.7}
                                        className={`justify-self-end rtl:rotate-180 transition-all duration-300 ${selected ? "rotate-90 text-accent rtl:rotate-90 lg:rotate-0 lg:translate-x-1 lg:rtl:rotate-180 lg:rtl:-translate-x-1" : "text-muted group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:text-accent"}`}
                                    />
                                </button>
                                <div id={mobilePanelId} className="lg:hidden" aria-live="polite">
                                    {selected && <article className={`mt-2 ${panelClass}`}>{details}</article>}
                                </div>
                            </div>
                        );
                    })}
                </div>
            </nav>

            <article id={desktopPanelId} className={`hidden lg:block ${panelClass}`} aria-live="polite">
                {details}
            </article>

            <style jsx>{`
                @keyframes experience-image-in {
                    from { opacity: .25; transform: scale(1.035); filter: blur(3px) saturate(.45); }
                    to { opacity: 1; transform: scale(1); filter: blur(0) saturate(.78); }
                }
                @keyframes experience-copy-in {
                    from { opacity: 0; transform: translateY(9px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                :global(.experience-image) {
                    animation: experience-image-in .75s cubic-bezier(.2,.75,.25,1) both;
                    filter: saturate(.78) contrast(1.04) brightness(.84);
                }
                :global(.experience-copy) {
                    animation: experience-copy-in .45s ease both;
                }
                @media (prefers-reduced-motion: reduce) {
                    :global(.experience-image),
                    :global(.experience-copy) { animation: none; }
                }
            `}</style>
        </div>
    );
}
