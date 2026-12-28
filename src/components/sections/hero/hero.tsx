import {getTranslations} from "next-intl/server";
import HeroFooter from "@/components/sections/footer/hero-footer";
import HeroFooterCard from "@/components/ui/cards/hero-footer-card";
import HeroNetworkBackground from "./hero-network-background";
import HeroNetworkNodes from "./hero-network-nodes";
import type {NetworkLabels} from "./hero-network-layout";
import styles from "./hero.module.css";

export default async function Hero() {
    const t = await getTranslations("Hero");
    const items = t.raw("items") as {title: string; desc: string}[];

    return (
        <section id="hero" className={`${styles.hero} relative isolate bg-black`}>
            <div className={styles.artwork}>
                <div className={styles.networkFrame}>
                    <HeroNetworkBackground />
                    <HeroNetworkNodes labels={t.raw("network") as NetworkLabels} />
                </div>
            </div>
            <div className={styles.intro}>
                <h1 className="font-semibold text-foreground">{t("title")}</h1>
                <p className="text-muted">{t("description")}</p>
            </div>
            <div className="relative">
                <HeroFooter />
                <div className={`${styles.cards} relative grid grid-cols-3`}>
                    {items.map((item) => (
                        <HeroFooterCard key={item.title} className={`${styles.card} flex min-w-0 flex-col justify-center text-center font-semibold`}>
                            <h2 className="text-foreground">{item.title}</h2>
                            <p className="text-muted">{item.desc}</p>
                        </HeroFooterCard>
                    ))}
                </div>
            </div>
        </section>
    );
}
