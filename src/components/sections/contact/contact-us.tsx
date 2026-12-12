import MotionSection from "@/components/ui/motion-section";
import Image from "next/image";
import {Mail, MapPin, MessageCircle, Navigation, Phone, Send} from "lucide-react";
import {getTranslations} from "next-intl/server";
import type {ReactNode} from "react";
import ContactForm from "./contact-form";
import {siteConfig} from "@/lib/site-config";
import Title from "@/components/ui/title";

type ContactLink = {
    href: string;
    title: string;
    description?: string;
    icon: ReactNode;
    external?: boolean;
};

function formatPhoneNumber(phone: string) {
    const digits = phone.replace(/\D/g, "");
    const landline = digits.match(/^9821(\d{4})(\d{4})$/);
    if (landline) return `+98 21 ${landline[1]} ${landline[2]}`;

    const mobile = digits.match(/^98(9\d{2})(\d{3})(\d{4})$/);
    if (mobile) return `+98 ${mobile[1]} ${mobile[2]} ${mobile[3]}`;
    return phone;
}

function ContactLinks({links, compact = false, iconOnly = false}: {links: ContactLink[]; compact?: boolean; iconOnly?: boolean}) {
    return (
        <ul className={iconOnly ? "flex flex-wrap items-center gap-3" : `grid grid-cols-1 gap-x-6 ${compact ? "gap-y-0 sm:grid-cols-2" : "sm:grid-cols-2"}`}>
            {links.map(({href, title, description, icon, external}) => (
                <li key={href}>
                    <a
                        href={href}
                        target={external ? "_blank" : undefined}
                        rel={external ? "noopener noreferrer" : undefined}
                        aria-label={iconOnly ? title : undefined}
                        title={iconOnly ? title : undefined}
                        className={iconOnly
                            ? "contact-social-icon group grid size-11 place-items-center rounded-full text-gold transition-all"
                            : `contact-detail group flex min-w-0 items-center gap-3 ${compact ? "py-1" : "py-3"} text-foreground transition-colors hover:text-gold`}
                    >
                        <span className={iconOnly ? "grid place-items-center" : "grid size-10 shrink-0 place-items-center text-gold"}>
                            {icon}
                        </span>
                        {!iconOnly && <span className="min-w-0">
                            <span className="block font-semibold">{title}</span>
                            {description && <span className="mt-1 block break-words text-sm text-secondary-text">{description}</span>}
                        </span>}
                    </a>
                </li>
            ))}
        </ul>
    );
}

export default async function ContactUs() {
    const t = await getTranslations("Contact");
    const email = siteConfig.organization.email;
    const latitude = 35.728425;
    const longitude = 51.32025;
    const directionsUrl = `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=17/${latitude}/${longitude}`;
    const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${longitude - 0.008}%2C${latitude - 0.008}%2C${longitude + 0.008}%2C${latitude + 0.008}&layer=mapnik&marker=${latitude}%2C${longitude}`;
    const {landline1, landline2, mobile, whatsapp, bale} = siteConfig.contact;
    const phoneNumbers = [
        {href: `tel:${landline1}`, value: formatPhoneNumber(landline1)},
        {href: `tel:${landline2}`, value: formatPhoneNumber(landline2)},
        {href: `tel:${mobile}`, value: formatPhoneNumber(mobile)},
    ];
    const social: ContactLink[] = [
        {
            href: siteConfig.social.instagram,
            title: t("instagram"),
            icon: <svg viewBox="0 0 448 512" className="size-5 fill-current" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" /></svg>,
            external: true,
        },
        {
            href: siteConfig.social.linkedin,
            title: t("linkedin"),
            icon: <svg viewBox="0 0 448 512" className="size-5 fill-current" aria-hidden="true"><path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" /></svg>,
            external: true,
        },
        {href: `https://wa.me/${whatsapp}`, title: t("whatsapp"), icon: <MessageCircle className="size-5" aria-hidden="true" />, external: true},
        {href: bale, title: t("bale"), icon: <Send className="size-5" aria-hidden="true" />, external: true},
    ];

    return (
        <MotionSection id="work-with-kardan" aria-labelledby="contact-title" className="contact-section py-8 sm:py-10">
            <div className="section-inset relative">
                {/*<header className="motion-part mb-5">*/}
                {/*    <span className="mb-3 block text-sm font-bold text-gold">{t("shortBrand")}</span>*/}
                {/*    <h2 id="contact-title" className="heading-1 text-foreground">{t("sectionTitle")}</h2>*/}
                {/*</header>*/}
                <Title brand={t("title")} title={t("title")}/>
                <div className="contact-layout mt-6 grid items-stretch gap-4 lg:grid-cols-[1fr_0.68fr_1fr]">
                    <section className="contact-panel contact-form-panel min-w-0" aria-label={t("formHeading")}>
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
                    </section>

                    <section className="contact-social-column flex min-w-0 items-center justify-center py-5 lg:py-0" aria-label={t("followSocialHeading")}>
                        <div className="flex min-h-[280px] w-full flex-col items-center justify-center gap-4 px-2 text-center">
                            <div className="contact-logo-lockup relative">
                                <Image
                                    src="/images/logo/logo-f-w.png"
                                    alt={t("shortBrand")}
                                    width={180}
                                    height={31}
                                    className="h-auto w-[180px]"
                                />
                                <span className="contact-k-mark" aria-hidden="true" />
                            </div>
                            <div className="contact-visual-rule h-px w-20" aria-hidden="true" />
                            <a href={`mailto:${email}`} className="contact-visual-email group flex items-center justify-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-gold">
                                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                                <span className="min-w-0 break-all">{email}</span>
                            </a>
                            <h3 className="text-sm font-semibold text-foreground">{t("followSocialHeading")}</h3>
                            <ContactLinks links={social} compact iconOnly />
                        </div>
                    </section>

                    <section className="contact-panel contact-details-panel min-w-0 space-y-4" aria-label={t("channelHeading")}>
                        <div className="flex items-center gap-3">
                            <Phone className="size-5 text-gold" aria-hidden="true" />
                            <h3 className="font-bold text-foreground">{t("phone")}</h3>
                        </div>
                        <ul className="-mt-2 space-y-1 ps-6">
                            {phoneNumbers.map(({href, value}) => (
                                <li key={href}>
                                    <a href={href} className="inline-flex py-1 text-sm text-secondary-text transition-colors hover:text-gold">
                                        <bdi dir="ltr">{value}</bdi>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        <p className="-mt-3 text-xs text-muted">{t("sampleContactNotice")}</p>
                        <div className="flex items-start gap-3">
                            <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                            <div>
                                <h3 className="font-bold text-foreground">{t("address")}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-secondary-text">{t("officeAddress")}</p>
                            </div>
                        </div>
                        <iframe
                            className="h-40 w-full rounded-control sm:h-44"
                            src={mapEmbedUrl}
                            title={t("mapTitle")}
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            allowFullScreen
                        />
                        <a href={directionsUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-sm font-semibold text-gold transition-colors hover:text-gold-highlight">
                            <Navigation className="size-4" aria-hidden="true" />
                            <span>{t("directions")}</span>
                        </a>
                    </section>
                </div>
            </div>
        </MotionSection>
    );
}
