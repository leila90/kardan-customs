"use client";

import { useTranslations } from "next-intl";
import DecisionRiver from "./decision-river";

export default function KardanHero() {
    const t = useTranslations("Hero");

    return (
        <section className="relative min-h-screen overflow-hidden bg-black text-cream">
            <DecisionRiver logoSrc="/logo.png" />

            <div className="pointer-events-none relative z-10 mx-auto grid min-h-screen max-w-7xl grid-cols-1 items-center px-6 py-24 lg:grid-cols-2 lg:px-10">
                <div />

                <div className="pointer-events-auto max-w-xl">
                    <p className="mb-5 text-sm tracking-widest text-accent">
                        {t("badge")}
                    </p>

                    <h1 className="text-4xl font-semibold leading-tight md:text-5xl lg:text-6xl">
                        {t("title")}
                    </h1>

                    <p className="mt-6 max-w-lg text-base leading-8 text-cream/70 md:text-lg">
                        {t("description")}
                    </p>

                    <div className="action-row mt-9 gap-3">
                        <a
                            href="#work-with-kardan"
                            className="rounded-pill bg-accent px-6 py-3 text-sm font-medium text-black transition hover:bg-gold"
                        >
                            {t("primaryButton")}
                        </a>

                        <a
                            href="#services"
                            className="rounded-pill border border-cream/15 px-6 py-3 text-sm text-cream/80 transition hover:border-accent/60 hover:text-cream"
                        >
                            {t("secondaryButton")}
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
