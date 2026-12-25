import Image from "next/image";
import {getTranslations, getLocale} from "next-intl/server";
import ExperienceInteractive, {type ExperienceItem} from "./experience-interactive";
import styles from "./experience.module.css";

export default async function ExperienceSection() {
    const [t, locale] = await Promise.all([getTranslations("ExperienceSection"), getLocale()]);
    const items = t.raw("items") as ExperienceItem[];

    return (
        <section id="experience" className={styles.section} aria-labelledby="experience-title">
            <div className={styles.inner}>
                <ExperienceInteractive
                    items={items}
                    locale={locale}
                    labels={{tabs: t("tabs"), previous: t("previous"), next: t("next")}}
                    heading={
                        <div className={styles.heading}>
                            <div className={styles.kicker}>
                                <span>{t("title")}</span>
                                <span className={styles.kickerLine} aria-hidden="true" />
                                <Image src="/images/logo/logo-f-w.png" alt="" width={100} height={17} />
                            </div>
                            <h2 id="experience-title" className={styles.title}>
                                {t.rich("subTitle", {industry: (value) => <span>{value}</span>})}
                            </h2>
                            <p className={styles.intro}>{t("description")}</p>
                        </div>
                    }
                />
            </div>
        </section>
    );
}
