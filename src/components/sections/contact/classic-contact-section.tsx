import Image from "next/image";
import {getTranslations} from "next-intl/server";
import Title from "@/components/ui/title";
import {siteConfig} from "@/lib/site-config";
import ContactForm from "./contact-form";
import SocialLinks from "./social-links";

export default async function ClassicContactSection() {
    const t = await getTranslations("Contact");

    return (
        <section id="contactUs" className="section-inset section-stack">
            <Title brand={t("brand")} title={t("title")} subTitle={t("subTitle")} />
            <div className="grid items-center gap-8 lg:grid-cols-2">
                <div className="py-4 sm:p-6 xl:p-10">
                    <ContactForm
                        classic
                        email={siteConfig.organization.email}
                        labels={{
                            heading: t("title"),
                            name: t("name"),
                            namePlaceholder: t("namePlaceholder"),
                            replyTo: t("email"),
                            replyToPlaceholder: t("emailPlaceholder"),
                            message: t("message"),
                            messagePlaceholder: t("messagePlaceholder"),
                            agreement: t("agreement"),
                            submit: t("submit"),
                            emailDraftNotice: t("emailDraftNotice"),
                        }}
                    />
                </div>
                <div className="flex flex-col items-center gap-6 px-4 sm:px-10">
                    <Image src="/images/logo/logo-f-w.png" alt="" width={200} height={200} />
                    <div className="h-px w-full bg-linear-to-r from-transparent via-accent to-transparent" />
                    <p className="max-w-md text-center text-sm leading-relaxed text-secondary-text">{t("aboutText")}</p>
                    <SocialLinks />
                </div>
            </div>
        </section>
    );
}
