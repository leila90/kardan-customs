import {getTranslations} from "next-intl/server";
import CooperationPathInteractive, {
    type CooperationStep,
} from "./cooperation-path-interactive";
import Link from "next/link";
import Title from "@/components/ui/title";

export default async function CooperationPathSection() {
    const t = await getTranslations("CooperationPathSection");
    const steps = t.raw("steps") as CooperationStep[];

    return (
        <section
            id="experience"
            className="mx-5 my-8 bg-transparent md:mx-30 md:my-12 relative isolate text-(--color-text-primary) "
        >
            <Title
                brand={t("brand")}
                title={t("title")}
            />
            <div className={"py-20"}>
                <div className="mb-12 max-w-3xl sm:mb-16">
                    <h2
                        id="cooperation-path-title"
                        className="text-3xl font-semibold leading-[1.55] tracking-tight sm:text-4xl lg:text-5xl"
                    >
                        {t("titleBefore")}{" "}
                        <span className="text-(--color-accent)">{t("titleAccent")}</span>
                    </h2>
                    <p className="mt-5 max-w-2xl text-sm leading-8 text-(--color-text-muted) sm:text-base">
                        {t("description")}
                    </p>
                </div>

                <CooperationPathInteractive steps={steps}/>

                <div className="mt-10 flex justify-start">
                    <Link
                        href="/contact"
                        className="group inline-flex items-center gap-3 rounded-full border border-(--color-accent)/35 px-5 py-3 text-sm font-medium text-(--color-text-primary) transition-all duration-300 hover:border-(--color-accent) hover:bg-(--color-accent)/10"
                    >
                        <span>{t("cta")}</span>
                        <span
                            aria-hidden="true"
                            className="text-lg text-(--color-accent) transition-transform duration-300 group-hover:-translate-x-1 rtl:group-hover:translate-x-1"
                        >
              {t("arrow")}
            </span>
                    </Link>
                </div>
            </div>
        </section>
    );
}
