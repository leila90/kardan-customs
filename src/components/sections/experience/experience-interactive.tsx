"use client";

import Image from "next/image";
import { useLocale } from "next-intl";
import { useId, useState } from "react";
import { ChevronsRight } from "lucide-react";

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

    const panelClass = "experience-domain-panel ui-card relative min-w-0 overflow-hidden shadow-lg";
    const details = (
        <>
            <div className="experience-domain-media relative m-3 h-52 overflow-hidden rounded-control bg-black/20 sm:m-4 sm:h-64 lg:m-5 lg:experience-media">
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
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10" />
                <span className="absolute end-3 top-3 rounded-pill border border-white/20 bg-black/35 px-3 py-1 text-caption tracking-widest text-white/90 shadow-lg backdrop-blur-md sm:end-4 sm:top-4">
                    {activeItem.number} / {new Intl.NumberFormat(locale, { minimumIntegerDigits: 2 }).format(items.length)}
                </span>
            </div>

            <div key={`${activeItem.id}-content`} className="experience-copy flex flex-col px-5 pb-5 pt-2 sm:px-6 sm:pb-6 lg:px-5 lg:pb-5 xl:px-6 xl:pb-6">
                <p className="mb-1 flex items-center gap-2 text-xs font-semibold tracking-wide text-accent sm:text-sm">
                    <span className="h-px w-6 bg-accent/70" aria-hidden="true" />
                    {activeItem.eyebrow}
                </p>
                <h3 className="text-lg font-bold leading-relaxed text-foreground sm:text-2xl">
                    {activeItem.heading}
                </h3>
                <p className="mt-2 text-sm leading-7 text-muted sm:mt-3 sm:text-base sm:leading-8">
                    {activeItem.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-foreground/10 pt-4 sm:mt-5 sm:pt-5">
                    {activeItem.tags.map((tag) => (
                        <span
                            key={tag}
                            className="rounded-pill border border-foreground/15 bg-foreground/[.025] px-3 py-1.5 text-xs text-foreground/80 transition-colors duration-300 hover:border-accent/45 hover:bg-accent/[.06]"
                        >
                            {tag}
                        </span>
                    ))}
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
                                    className="experience-domain-option ui-selection group relative grid scroll-mt-24 min-h-14 w-full experience-selector items-center gap-2 overflow-hidden px-3 py-3 text-start transition-all duration-300 sm:min-h-16 sm:px-4"
                                >
                                    <span className={`experience-domain-number relative z-10 grid h-8 w-8 place-items-center rounded-full border text-xs font-semibold tracking-wider transition-all duration-300 ${selected ? "is-active text-accent" : "text-muted"}`}>
                                        {item.number}
                                    </span>
                                    <span className={`relative z-10 min-w-0 text-sm font-semibold leading-7 transition-colors sm:text-base ${selected ? "text-foreground" : "text-foreground/80"}`}>
                                        {item.title}
                                    </span>
                                    <ChevronsRight
                                        size={19}
                                        strokeWidth={1.7}
                                        className={`relative z-10 justify-self-end rtl:rotate-180 transition-all duration-300 ${selected ? "rotate-90 text-accent rtl:rotate-90 lg:rotate-0 lg:translate-x-1 lg:rtl:rotate-180 lg:rtl:-translate-x-1" : "text-muted group-hover:translate-x-1 rtl:group-hover:-translate-x-1 group-hover:text-accent"}`}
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
                    from { opacity: .25; filter: blur(3px) saturate(.45); }
                    to { opacity: 1; filter: blur(0) saturate(.78); }
                }
                @keyframes experience-copy-in {
                    from { opacity: 0; transform: translateY(9px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                :global(.experience-image) {
                    animation: experience-image-in .75s cubic-bezier(.2,.75,.25,1) both;
                    filter: saturate(.78) contrast(1.04) brightness(.84);
                    transition: transform .7s cubic-bezier(.2,.75,.25,1);
                }
                :global(.experience-copy) {
                    animation: experience-copy-in .45s ease both;
                }
                :global(.experience-domain-panel) {
                    border-color: color-mix(in srgb, var(--color-accent) 24%, var(--border-subtle));
                    background: transparent;
                    box-shadow: 0 18px 48px rgba(0, 0, 0, .14), inset 0 1px rgba(255, 255, 255, .025);
                }
                :global(.experience-domain-panel:hover .experience-image) {
                    transform: scale(1.035);
                }
                :global(.experience-domain-media) {
                    border: 1px solid rgba(255, 255, 255, .12);
                    box-shadow: 0 12px 34px rgba(0, 0, 0, .22);
                }
                :global(.experience-domain-option) {
                    background: linear-gradient(110deg, rgba(255, 255, 255, .018), transparent 72%);
                }
                :global(.experience-domain-option:hover),
                :global(.experience-domain-option[aria-pressed="true"]) {
                    border-color: color-mix(in srgb, var(--color-accent) 42%, var(--border-subtle));
                    background: linear-gradient(100deg, color-mix(in srgb, var(--color-accent) 8%, var(--surface-card)), var(--surface-card) 76%);
                    box-shadow: inset 0 1px rgba(255, 255, 255, .035), 0 8px 22px rgba(0, 0, 0, .12);
                }
                :global(.experience-domain-number) {
                    border-color: color-mix(in srgb, var(--color-accent) 32%, var(--border-subtle));
                    background: radial-gradient(circle at 32% 24%, color-mix(in srgb, var(--color-accent) 14%, transparent), color-mix(in srgb, var(--surface-card) 94%, transparent));
                    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, .035), 0 0 10px color-mix(in srgb, var(--color-accent) 10%, transparent);
                }
                :global(.experience-domain-number.is-active) {
                    border-color: color-mix(in srgb, var(--color-accent) 72%, var(--color-gold-highlight));
                    background: radial-gradient(circle at 32% 24%, color-mix(in srgb, var(--color-gold-highlight) 24%, transparent), color-mix(in srgb, var(--color-accent) 7%, var(--surface-card)));
                    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--color-gold-highlight) 22%, transparent), 0 0 15px color-mix(in srgb, var(--color-accent) 22%, transparent);
                }
                @media (prefers-reduced-motion: reduce) {
                    :global(.experience-image),
                    :global(.experience-copy) { animation: none; }
                    :global(.experience-image) { transition: none; }
                }
            `}</style>
        </div>
    );
}
