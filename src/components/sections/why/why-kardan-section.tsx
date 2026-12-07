import { getTranslations } from "next-intl/server";
import { ArrowRight } from "lucide-react";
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
          className={`${styles.section} relative isolate overflow-hidden text-foreground section-inset bg-transparent md:my-12`}
      >
        <Title
            brand={t("brand")}
            title={t("title")}
        />


        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-5 lg:gap-16 xl:gap-20 py-10 sm:py-20">
          <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:order-1 lg:col-span-3">
            {items.map((item, index) => (
              <article
                key={item.title}
                className={`${styles.card} group relative flex min-h-60 flex-col overflow-hidden ui-card p-6 text-start sm:min-h-66 sm:p-7 lg:p-8`}
                style={{ ["--card-index" as string]: index }}
              >
                <span aria-hidden="true" className={styles.cardGlow} />
                <span aria-hidden="true" className={styles.dash} />
                <span className="relative z-10 mt-5 text-xl font-bold leading-relaxed text-white sm:text-2xl">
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

          <div className="order-1 lg:order-2 lg:col-span-2">
            <span className="mb-5 block text-xs font-medium tracking-widest text-accent">
              {t("kicker")}
            </span>
            <h2
              id="why-kardan-title"
              className="max-w-xl text-3xl font-bold leading-relaxed tracking-tight sm:text-5xl xl:text-5xl"
            >
              {t("titleBefore")}{" "}
              <span className={styles.titleAccent}>{t("titleAccent")}</span>
            </h2>
            <p className="mt-7 max-w-lg text-base leading-9 text-muted sm:text-lg">
              {t("description")}
            </p>
            <div className="action-row">
              <Link
                href="/about"
                className="group mt-10 inline-flex items-center gap-4 text-sm font-semibold text-accent transition-colors hover:text-white"
              >
                <span>{t("link")}</span>
                <ArrowRight
                  aria-hidden="true"
                  size={20}
                  className="transition-transform duration-300 group-hover:translate-x-2 rtl:rotate-180 rtl:group-hover:-translate-x-2"
                />
              </Link>
            </div>
          </div>
        </div>
    </section>
  );
}
