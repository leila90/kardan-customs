import { getTranslations } from "next-intl/server";
import Link from "next/link";
import styles from "./why-kardan-section.module.css";
import Title from "@/components/ui/title";

type TrustItem = {
  title: string;
  description: string;
};

export default async function WhyKardanSection() {
  const t = await getTranslations("WhyKardanSection");
  const items = t.raw("items") as TrustItem[];

  return (
      <section
          id="experience"
          className={`${styles.section} relative isolate overflow-hidden text-(--color-text-primary) mx-5 bg-transparent md:mx-30 md:my-12`}
      >
        <Title
            brand={t("brand")}
            title={t("title")}
        />


        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-[minmax(0,1.55fr)_minmax(290px,0.9fr)] lg:gap-16 xl:gap-20 py-20">
          <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:order-1">
            {items.map((item, index) => (
              <article
                key={item.title}
                className={`${styles.card} group relative flex min-h-[245px] flex-col overflow-hidden rounded-xl border border-white/25 p-6 text-right sm:min-h-[265px] sm:p-7 lg:p-8`}
                style={{ ["--card-index" as string]: index }}
              >
                <span aria-hidden="true" className={styles.cardGlow} />
                <span aria-hidden="true" className={styles.dash} />
                <span className="relative z-10 mt-5 text-xl font-bold leading-[1.65] text-white sm:text-2xl">
                  {item.title}
                </span>
                <p className="relative z-10 mt-4 text-sm leading-8 text-white/75 sm:text-base">
                  {item.description}
                </p>
                <span aria-hidden="true" className={styles.cardIndex}>
                  {String(index + 1).padStart(2, "0")}
                </span>
              </article>
            ))}
          </div>

          <div className="order-1 lg:order-2" dir="rtl">
            <span className="mb-5 block text-xs font-medium tracking-[0.12em] text-(--color-accent)">
              {t("kicker")}
            </span>
            <h2
              id="why-kardan-title"
              className="max-w-xl text-4xl font-bold leading-[1.55] tracking-tight sm:text-5xl xl:text-[3.5rem]"
            >
              {t("titleBefore")}{" "}
              <span className={styles.titleAccent}>{t("titleAccent")}</span>
            </h2>
            <p className="mt-7 max-w-lg text-base leading-9 text-(--color-text-muted) sm:text-lg">
              {t("description")}
            </p>
            <Link
              href="/about"
              className="group mt-10 inline-flex items-center gap-4 text-sm font-semibold text-(--color-accent) transition-colors hover:text-white"
            >
              <span>{t("link")}</span>
              <span
                aria-hidden="true"
                className="text-xl transition-transform duration-300 group-hover:-translate-x-2"
              >
                ←
              </span>
            </Link>
          </div>
        </div>
    </section>
  );
}
