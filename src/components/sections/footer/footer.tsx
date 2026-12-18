import Image from "next/image";
import {ArrowUpRight} from "lucide-react";
import { getTranslations } from "next-intl/server";
import type { Locale } from "next-intl";
import FooterHeader from "@/components/sections/footer/footer-header";
import FooterLinkColumn from "@/components/sections/footer/footer-link-column";
import NewsletterForm from "@/components/sections/footer/newsletter-form";
import { navItems } from "@/components/layout/navbar/nav-items";
import { siteConfig } from "@/lib/site-config";

export default async function Footer({ locale }: { locale: Locale }) {
    const t = await getTranslations({ locale, namespace: "Footer" });
    const tNav = await getTranslations({ locale, namespace: "Navbar" });

    const importantLinks = navItems.map((item) => ({
        label: tNav(item.key),
        href: item.slug === "" ? `/${locale}` : `/${locale}/${item.slug}`,
    }));

    const socialLinks = [
        { label: "Instagram", href: siteConfig.social.instagram },
        { label: "LinkedIn", href: siteConfig.social.linkedin },
        { label: "Telegram", href: siteConfig.social.telegram },
    ].filter((link): link is {label: string; href: string} => !!link.href);

    return (
        <section id="footer" dir={locale === "fa" ? "rtl" : "ltr"}>
            <FooterHeader />
            <footer className="bg-black pt-28 sm:pt-50 pb-12">
                <div className="section-inset">
                    <div className="grid grid-cols-2 gap-x-4 gap-y-10 xl:grid-cols-6 xl:gap-x-8">
                        <div className="col-span-2 min-w-0">
                            <div className="flex w-full min-w-0 flex-col items-center text-center md:items-start md:text-start">
                                <div className="w-full max-w-sm">
                                    <Image src="/images/logo/logo-f-w.png" alt={siteConfig.name} width={200} height={34} />
                                    <div className="my-4 h-px w-full rtl:bg-linear-to-l bg-linear-to-r from-accent to-transparent" />
                                    <p className="text-sm text-white/60">
                                        {t("about")}
                                    </p>
                                </div>
                            </div>
                            <NewsletterForm
                                heading={t("newsletterHeading")}
                                placeholder={t("newsletterPlaceholder")}
                                submitLabel={t("subscribe")}
                            />
                        </div>

                        <FooterLinkColumn heading={t("linksHeading")} links={importantLinks} />
                        <FooterLinkColumn heading={t("socialHeading")} links={socialLinks} />

                        <div className="col-span-2 flex min-w-0 flex-col items-center text-center md:items-start md:text-start">
                            <div className="w-full max-w-sm">
                                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-accent">Kardan Trade</span>
                                <h3 className="mt-3 text-lg font-semibold leading-relaxed text-white">{t("routeHeading")}</h3>
                                <p className="mt-2 text-sm leading-relaxed text-white/60">{t("routeDescription")}</p>
                                <a href={`/${locale}/#work-with-kardan`} className="group mt-5 inline-flex items-center gap-2 text-sm font-semibold text-accent transition-colors hover:text-white">
                                    <span>{t("routeButton")}</span>
                                    <ArrowUpRight className="size-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 mb-4 h-px w-full bg-linear-to-r from-transparent via-accent to-transparent" />

                    <div className="flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-start">
                        <p className="text-xs text-white/60">
                            {t("copyright", { year: new Date().getFullYear() })}
                        </p>
                        <div className="flex items-center justify-center gap-6">
                            <span className="text-xs text-white/60 transition-colors hover:text-white">
                                {t("terms")}
                            </span>
                            <div className="h-4 w-px bg-white/20" />
                            <span className="text-xs text-white/60 transition-colors hover:text-white">
                                {t("privacy")}
                            </span>
                        </div>
                    </div>
                </div>
            </footer>
        </section>
    );
}
