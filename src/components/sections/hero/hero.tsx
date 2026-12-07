import {getTranslations} from "next-intl/server";
import HeroFooter from "@/components/sections/footer/hero-footer";
import HeroFooterCard from "@/components/ui/cards/hero-footer-card";
import HeroNetworkBackground from "./hero-network-background";
import styles from "./hero.module.css";

export default async function Hero() {
    const t = await getTranslations("Hero");
    const items = t.raw("items") as {title: string; desc: string}[];

    return (
        <section className="hero-section relative flex flex-col overflow-hidden bg-black sm:min-h-svh">
            <div className={`${styles.artwork} relative order-2 aspect-video w-full sm:absolute sm:inset-0 sm:aspect-auto`}>
                <HeroNetworkBackground duration={20000} />
            </div>
            <div className={`${styles.intro} hero-intro relative z-10 order-1 mx-5 flex min-h-0 flex-col px-4 sm:flex-1 md:mx-12 xl:mx-40`}>
                <h1 className="text-2xl font-semibold text-foreground">{t("title")}</h1>
                <p className="pb-2 pt-4 text-base text-muted sm:py-5">{t("description")}</p>
            </div>
            <div className="relative z-20 order-3 mt-8 w-full px-4 sm:mt-0 sm:px-5">
                <HeroFooter />
                <div className="relative mx-auto grid w-full max-w-7xl grid-cols-3 gap-2 sm:gap-4">
                    {items.map((item) => (
                        <HeroFooterCard key={item.title} className={`${styles.card} flex min-h-20 min-w-0 flex-col justify-center px-1.5 py-4 text-center sm:py-5`}>
                            <h2 className="wrap-break-word text-xs font-semibold text-foreground sm:pt-5 sm:text-xl">{item.title}</h2>
                            <p className="hidden py-5 text-sm font-semibold text-muted sm:block">{item.desc}</p>
                        </HeroFooterCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
