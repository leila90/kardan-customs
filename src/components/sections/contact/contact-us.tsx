import MotionSection from "@/components/ui/motion-section";
import Image from "next/image";
import {Mail, MapPin, MessageCircle, Navigation, Phone, Send} from "lucide-react";
import {getLocale, getTranslations} from "next-intl/server";
import type {ReactNode} from "react";
import ContactForm from "./contact-form";
import {getContactDelivery} from "@/lib/contact-delivery";
import {siteConfig} from "@/lib/site-config";
import Title from "@/components/ui/title";

type SocialLink = {href?: string; title: string; icon: ReactNode};

const samplePhoneNumbers = ["+98 21 0000 0000", "+98 21 0000 0001", "+98 910 000 0000"];
const socialIconClass = "contact-social-icon group grid size-11 place-items-center rounded-full text-gold transition-all";
const phoneClass = "inline-flex py-1 text-sm text-secondary-text";


function formatPhoneNumber(phone: string) {
    const digits = phone.replace(/^\+/, "");
    const landline = digits.match(/^9821(\d{4})(\d{4})$/);
    if (landline) return `+98 21 ${landline[1]} ${landline[2]}`;
    const mobile = digits.match(/^98(9\d{2})(\d{3})(\d{4})$/);
    if (mobile) return `+98 ${mobile[1]} ${mobile[2]} ${mobile[3]}`;
    return phone;
}

export default async function ContactUs() {
    const t = await getTranslations("Contact");
    const locale = await getLocale();
    const delivery = getContactDelivery();
    const {email, officePhoneSlots, coordinates} = siteConfig.contact;
    const address = t("officeAddress");
    const {latitude, longitude} = coordinates ?? {latitude: 35.728425, longitude: 51.32025};
    const directionsUrl = coordinates
        ? `https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=17/${latitude}/${longitude}`
        : `https://www.openstreetmap.org/search?query=${encodeURIComponent(address)}`;
    const mapQuery = new URLSearchParams({
        bbox: [longitude - .008, latitude - .008, longitude + .008, latitude + .008].join(","),
        layer: "mapnik",
        ...(coordinates ? {marker: `${latitude},${longitude}`} : {}),
    });
    const mapEmbedUrl = `https://www.openstreetmap.org/export/embed.html?${mapQuery}`;
    const {whatsapp, bale} = siteConfig.social;
    const social: SocialLink[] = [
        {
            href: siteConfig.social.instagram,
            title: t("instagram"),
            icon: <svg viewBox="0 0 448 512" className="size-5 fill-current" aria-hidden="true"><path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" /></svg>,
        },
        {
            href: siteConfig.social.linkedin,
            title: t("linkedin"),
            icon: <svg viewBox="0 0 448 512" className="size-5 fill-current" aria-hidden="true"><path d="M100.3 448H7.4V148.9h92.9zM53.8 108.1C24.1 108.1 0 83.5 0 53.8a53.8 53.8 0 0 1 107.6 0c0 29.7-24.1 54.3-53.8 54.3zM447.9 448h-92.7V302.4c0-34.7-.7-79.2-48.3-79.2-48.3 0-55.7 37.7-55.7 76.7V448h-92.8V148.9h89.1v40.8h1.3c12.4-23.5 42.7-48.3 87.9-48.3 94 0 111.3 61.9 111.3 142.3V448z" /></svg>,
        },
        {href: whatsapp, title: t("whatsapp"), icon: <MessageCircle className="size-5" aria-hidden="true" />},
        {href: bale, title: t("bale"), icon: <Send className="size-5" aria-hidden="true" />},
    ];
    const hasSamples = !whatsapp || !bale || officePhoneSlots.some((phone) => !phone);

    return (
        <MotionSection id="work-with-kardan" aria-labelledby="contact-title" className="contact-section py-8 sm:py-10">
            <div className="section-inset relative">
                <Title id="contact-title" brand={t("shortBrand")} title={t("title")} />
                <div className="contact-layout mt-6 grid items-stretch gap-4 lg:grid-cols-[1fr_0.68fr_1fr]">
                    <section className="contact-panel contact-form-panel min-w-0" aria-labelledby="contact-form-heading">
                        <ContactForm siteKey={delivery?.siteKey} email={email} locale={locale} labels={{
                            heading: t("formHeading"), name: t("name"), replyTo: t("replyTo"),
                            subject: t("subject"), message: t("message"), submit: t("submit"),
                            emailDraftNotice: t("emailDraftNotice"), directNotice: t("directNotice"), privacyLink: t("privacyLink"),
                            pending: t("pending"), success: t("success"), invalid: t("invalid"),
                            captcha: t("captcha"), unavailable: t("unavailable"), error: t("error"), limit: t("limit"),
                            verificationLoading: t("verificationLoading"), verificationRetry: t("verificationRetry"),
                        }} />
                    </section>

                    <section className="contact-social-column flex min-w-0 items-center justify-center py-5 lg:py-0" aria-label={t("followSocialHeading")}>
                        <div className="flex min-h-[280px] w-full flex-col items-center justify-center gap-4 px-2 text-center">
                            <div className="contact-logo-lockup relative">
                                <Image src="/images/logo/logo-f-w.png" alt={t("shortBrand")} width={180} height={31} className="h-auto w-[180px]" />
                                <span className="contact-k-mark" aria-hidden="true" />
                            </div>
                            <div className="contact-visual-rule h-px w-20" aria-hidden="true" />
                            {email && <a href={`mailto:${email}`} className="contact-visual-email group flex items-center justify-center gap-2 text-sm font-semibold text-foreground transition-colors hover:text-gold">
                                <Mail className="size-4 shrink-0 text-gold" aria-hidden="true" />
                                <span className="min-w-0 break-all">{email}</span>
                            </a>}
                            <h3 className="text-sm font-semibold text-foreground">{t("followSocialHeading")}</h3>
                            <ul className="flex flex-wrap items-center gap-3">
                                {social.map(({href, title, icon}) => (
                                    <li key={title}>
                                        {href ? (
                                            <a href={href} target="_blank" rel="noopener noreferrer" aria-label={title} title={title} className={socialIconClass}>
                                                <span className="grid place-items-center">{icon}</span>
                                            </a>
                                        ) : (
                                            <span role="link" aria-disabled="true" aria-label={title} title={title} className={socialIconClass}>
                                                <span className="grid place-items-center">{icon}</span>
                                            </span>
                                        )}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    </section>

                    <section className="contact-panel contact-details-panel min-w-0 space-y-4" aria-label={t("channelHeading")}>
                        <div className="flex items-start gap-3">
                            <Phone className="size-5 text-gold" aria-hidden="true" />
                            <h3 className="font-bold text-foreground">{t("phone")}</h3>
                        </div>
                        <ul className="-mt-2 space-y-1 ps-6">
                            {officePhoneSlots.map((phone, index) => (
                                <li key={samplePhoneNumbers[index]}>
                                    {phone ? (
                                        <a href={`tel:${phone}`} className={`${phoneClass} transition-colors hover:text-gold`}>
                                            <bdi dir="ltr">{formatPhoneNumber(phone)}</bdi>
                                        </a>
                                    ) : (
                                        <span className={phoneClass}><bdi dir="ltr">{samplePhoneNumbers[index]}</bdi></span>
                                    )}
                                </li>
                            ))}
                        </ul>
                        {hasSamples && <p className="-mt-3 text-xs text-muted">{t("sampleContactNotice")}</p>}
                        <div className="flex items-start gap-3">
                            <MapPin className="mt-1 size-5 shrink-0 text-gold" aria-hidden="true" />
                            <div>
                                <h3 className="font-bold text-foreground">{t("address")}</h3>
                                <p className="mt-1 text-sm leading-relaxed text-secondary-text">{address}</p>
                            </div>
                        </div>
                        <iframe className="h-40 w-full rounded-control sm:h-44" src={mapEmbedUrl}
                                title={t("mapTitle")} loading="lazy" referrerPolicy="no-referrer" allowFullScreen />
                        <a href={directionsUrl} target="_blank" rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-highlight">
                            <Navigation className="size-4" aria-hidden="true" />
                            <span>{t("directions")}</span>
                        </a>
                    </section>
                </div>
            </div>
        </MotionSection>
    );
}
