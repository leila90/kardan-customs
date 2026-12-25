import SectionAction, {sectionActionClass} from "@/components/ui/section-action";
import { getTranslations } from "next-intl/server";
import {Link} from "@/i18n/navigation";
import styles from "./why-kardan-section.module.css";
import Title from "@/components/ui/title";
import { RealCasesCard } from "@/components/ui/cards/real_cases_card";

type TrustItem = {
  title: string;
  description: string;
};

const trustImages = [
  "/images/experience/01.jpg",
  "/images/experience/02.jpg",
  "/images/experience/03.jpg",
  "/images/experience/04.jpg",
];

export default async function WhyKardanSection({full = false}: {full?: boolean}) {
  const t = await getTranslations("WhyKardanSection");
  const items = t.raw("items") as TrustItem[];

  return (
      <section
          id="why-kardan"
          className="relative isolate overflow-hidden text-foreground section-inset bg-transparent md:my-12"
      >
        <Title
            brand={t("brand")}
            title={t("title")}
        />


        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-5 lg:gap-16 xl:gap-20 pt-10 pb-6 sm:pt-20 sm:pb-8">
          <div className="order-2 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:order-1 lg:col-span-3">
            {items.map((item, index) => (
              <RealCasesCard
                key={item.title}
                title={item.title}
                description={item.description}
                image={trustImages[index % trustImages.length]}
                imageAlt={item.title}
                textVariant="prominent"
              />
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
          </div>
        </div>
        {full && (
          <section className="mt-8 max-w-3xl">
            <h2 className="heading-3 text-foreground">{t("approachTitle")}</h2>
            <p className="mt-3 leading-relaxed text-muted">{t("approach")}</p>
            <Link href="/#work-with-kardan" className="mt-4 inline-block text-accent underline">{t("contactLink")}</Link>
          </section>
        )}
        {!full && <div className="action-row mt-3">
          <Link href="/about" className={sectionActionClass}>
            <SectionAction>{t("link")}</SectionAction>
          </Link>
        </div>}
    </section>
  );
}
