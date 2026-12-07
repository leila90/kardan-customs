import { ArrowRight } from "lucide-react";
import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import Image from "next/image";

export default async function RouteCta() {
    const [t, contact] = await Promise.all([getTranslations("RouteCta"), getTranslations("Contact")]);

    return (
        <section id="route-review" className="relative flex overflow-hidden py-20 sm:py-24 bg-panel">

            <Image
                className="absolute right-0 cta-edge-mask"
                alt=""
                src="/images/cta.png"
                width={700}
                height={300}
            />

            <div className="relative z-10 mx-auto max-w-4xl px-5 text-center sm:px-8">
                <p className="text-sm tracking-widest text-accent uppercase">
                    {contact("sectionTitle")}
                </p>

                <h2 className="mx-auto mt-4 max-w-3xl text-xl font-semibold tracking-tight text-foreground sm:text-xl lg:text-2xl">
                    {t("title")}
                </h2>

                <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-secondary-text sm:text-base">
                    {t("description")}
                </p>

                <div className="mt-8">
                    <Link href="/#contactUs" className="ui-button button-outline button-wide">
                        {t("button")}

                        <ArrowRight
                            size={17}
                            className="transition-transform duration-300 group-hover:translate-x-1 ltr:ml-5 rtl:mr-5 rtl:ml-0 rtl:rotate-180 rtl:group-hover:-translate-x-1"
                        />
                    </Link>
                </div>
            </div>

            {/* Left image - horizontally flipped */}
            <Image
                className="absolute hidden sm:block left-0 cta-edge-mask -scale-x-100"
                alt=""
                src="/images/cta.png"
                width={700}
                height={300}
            />

        </section>
    );
}
