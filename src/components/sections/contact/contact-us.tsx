import MotionSection from "@/components/ui/motion-section";
import {Camera, Mail, MessageCircle, Phone, Send, type LucideIcon} from "lucide-react";
import {getTranslations} from "next-intl/server";
import SectionHeading from "@/components/ui/section-heading";
import ContactForm from "./contact-form";
import {siteConfig} from "@/lib/site-config";

type ContactLink = {
    href: string;
    title: string;
    description?: string;
    icon: LucideIcon;
};

function ContactLinks({links}: {links: ContactLink[]}) {
    return (
        <ul className="divide-y divide-outline/40">
            {links.map(({href, title, description, icon: Icon}) => (
                <li key={href}>
                    <a href={href} className="group flex items-center gap-4 py-4 text-foreground transition-colors hover:text-gold">
                        <Icon className="size-7 shrink-0" aria-hidden="true" />
                        <div>
                            <span className="block text-lg font-semibold">{title}</span>
                            {description && <span className="mt-1 block text-sm text-secondary-text">{description}</span>}
                        </div>
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default async function ContactUs() {
    const t = await getTranslations("Contact");
    const email = siteConfig.organization.email;
    const {phone, whatsapp} = siteConfig.contact;
    const channels: ContactLink[] = [
        ...(phone ? [{href: `tel:${phone}`, title: t("phone"), description: t("phoneDescription"), icon: Phone}] : []),
        ...(whatsapp ? [{href: `https://wa.me/${whatsapp}`, title: t("whatsapp"), description: t("whatsappDescription"), icon: MessageCircle}] : []),
        {href: `mailto:${email}`, title: t("email"), description: t("emailDescription"), icon: Mail},
    ];
    const social: ContactLink[] = [
        {href: siteConfig.social.instagram, title: t("instagram"), icon: Camera},
        {href: siteConfig.social.telegram, title: t("telegram"), icon: Send},
    ];

    return (
        <MotionSection id="work-with-kardan" aria-labelledby="contact-title" className="contact-section py-10 sm:py-14">
            <div className="section-inset relative">
                <SectionHeading id="contact-title" title={t("sectionTitle")} brand={t("shortBrand")} />
                <div className="mt-8 grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
                    <div className="motion-part min-w-0">
                        <h3 className="section-lead text-xl font-bold text-foreground sm:text-2xl">{t("channelHeading")}</h3>
                        <p className="mt-3 text-secondary-text">{t("channelDescription")}</p>
                        <div className="mt-5">
                            <ContactLinks links={channels} />
                        </div>

                        <h3 className="section-label mt-8 text-xl font-bold text-foreground">{t("socialHeading")}</h3>
                        <div className="mt-2">
                            <ContactLinks links={social} />
                        </div>
                    </div>
                    <ContactForm
                        email={email}
                        labels={{
                            heading: t("formHeading"),
                            name: t("name"),
                            replyTo: t("replyTo"),
                            subject: t("subject"),
                            message: t("message"),
                            submit: t("submit"),
                            emailDraftNotice: t("emailDraftNotice"),
                        }}
                    />
                </div>
            </div>
        </MotionSection>
    );
}
