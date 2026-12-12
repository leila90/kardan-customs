import Image from "next/image";
import {getTranslations} from "next-intl/server";
import styles from "./global-trade-section.module.css";

export default async function GlobalTradeSection() {
    const t = await getTranslations("GlobalTrade");

    return (
        <section className={styles.section} aria-labelledby="global-trade-title">
            <div className={styles.ambient} aria-hidden="true" />

            <div className={styles.globeStage} aria-hidden="true">
                <div className={styles.globe}>
                    <div className={styles.mapTrack}>
                        <Image src="/images/global-trade/world-land.svg" className={styles.mapTile} alt="" width={960} height={480} unoptimized />
                        <Image src="/images/global-trade/world-land.svg" className={styles.mapTile} alt="" width={960} height={480} unoptimized />
                    </div>
                    <svg viewBox="0 0 480 480" className={styles.globeGrid}>
                        <ellipse cx="240" cy="240" rx="88" ry="236" />
                        <ellipse cx="240" cy="240" rx="174" ry="236" />
                        <ellipse cx="240" cy="240" rx="236" ry="76" />
                        <ellipse cx="240" cy="240" rx="236" ry="158" />
                        <path d="M4 240h472" />
                    </svg>
                    <div className={styles.globeShade} />
                    <span className={styles.globeShine} />
                </div>
            </div>

            <svg className={styles.wave} viewBox="0 0 1440 540" preserveAspectRatio="none" aria-hidden="true">
                <path d="M0 24C250 24 343 258 720 258S1190 24 1440 24V540H0Z" />
            </svg>

            <div className={styles.copy}>
                <p className={styles.eyebrow}><span />{t("eyebrow")}<span /></p>
                <h2 id="global-trade-title">{t("title")}</h2>
                <p className={styles.description}>{t("description")}</p>
            </div>
        </section>
    );
}
