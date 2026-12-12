import {getTranslations} from "next-intl/server";
import Title from "@/components/ui/title";

export default async function PreActionConversation() {
    const t = await getTranslations("PreActionConversation");
    const items = t.raw("items") as { title: string; desc: string }[];

    return (
        <section id="pre-action" className="section-inset section-stack relative z-1 bg-transparent">
            <Title brand={t("title")} title={t("title")} subTitle={t("subTitle")} description={t("description")}/>

                <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
                    {items.map((item, index) => {

                        return (
                            <div key={index} className="conversation-step-card cursor-pointer">
                                <div className="flex flex-row items-center gap-3">
                                    <div
                                        className="conversation-step-marker flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                                        aria-hidden="true"
                                    >
                                        <span className="conversation-step-number">
                                            {String(index + 1).padStart(2, "0")}
                                        </span>
                                    </div>
                                    <div className="conversation-step-connector h-px w-full bg-accent" aria-hidden="true" />

                                </div>
                                <div className="conversation-step-copy flex flex-col p-5">
                                    <h3 className="text-base font-semibold text-foreground sm:text-lg">
                                        {item.title}
                                    </h3>
                                    <p className="mt-3 text-sm leading-7 text-muted">
                                        {item.desc}
                                    </p>
                                </div>
                            </div>
                        );
                    })}
                </div>

            <style>{`
                .conversation-step-marker {
                    border: 1px solid color-mix(in srgb, var(--color-accent) 42%, var(--border-subtle));
                    background: transparent;
                    box-shadow: 0 0 5px color-mix(in srgb, var(--color-accent) 10%, transparent), inset 0 0 8px color-mix(in srgb, var(--color-accent) 4%, transparent);
                    transition: filter .3s ease, border-color .3s ease, box-shadow .3s ease, transform .3s ease;
                }
                .conversation-step-number {
                    color: var(--color-accent);
                    font-size: .8rem;
                    font-weight: 500;
                    font-variant-numeric: tabular-nums;
                    transition: color .3s ease, font-weight .3s ease, text-shadow .3s ease;
                }
                .conversation-step-connector {
                    transition: filter .3s ease, opacity .3s ease;
                }
                .conversation-step-copy h3 {
                    transition: color .3s ease, transform .3s ease, text-shadow .3s ease;
                }
                .conversation-step-copy p {
                    transition: color .3s ease, transform .3s ease;
                }
                .conversation-step-card:hover .conversation-step-marker {
                    border-color: var(--color-gold-highlight);
                    box-shadow: 0 0 0 3px color-mix(in srgb, var(--color-accent) 9%, transparent), 0 0 18px color-mix(in srgb, var(--color-accent) 32%, transparent), inset 0 0 12px color-mix(in srgb, var(--color-accent) 12%, transparent);
                    transform: scale(1.05);
                }
                .conversation-step-card:hover .conversation-step-number {
                    color: var(--color-gold-highlight);
                    font-weight: 750;
                    text-shadow: 0 0 10px color-mix(in srgb, var(--color-accent) 42%, transparent);
                }
                .conversation-step-card:hover .conversation-step-connector {
                    filter: brightness(1.5);
                    opacity: 1;
                }
                .conversation-step-card:hover .conversation-step-copy h3 {
                    color: var(--color-gold-highlight);
                    text-shadow: 0 0 14px color-mix(in srgb, var(--color-accent) 24%, transparent);
                    transform: translateY(-2px);
                }
                .conversation-step-card:hover .conversation-step-copy p {
                    color: color-mix(in srgb, var(--color-foreground) 78%, var(--color-muted));
                    transform: translateY(-1px);
                }
                @media (prefers-reduced-motion: reduce) {
                    .conversation-step-marker,
                    .conversation-step-number,
                    .conversation-step-connector,
                    .conversation-step-copy h3,
                    .conversation-step-copy p { transition: none; }
                }
            `}</style>
        </section>
    );
}
