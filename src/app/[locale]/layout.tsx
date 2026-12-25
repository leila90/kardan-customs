import type {Metadata} from "next";
import {headers} from "next/headers";
import {notFound} from "next/navigation";
import {hasLocale, NextIntlClientProvider} from "next-intl";
import {getMessages, getTranslations, setRequestLocale} from "next-intl/server";
import Navbar from "@/components/layout/navbar/navbar";
import Footer from "@/components/sections/footer/footer";
import OrganizationJsonLd from "@/components/seo/organization-json-ld";
import {routing} from "@/i18n/routing";
import {nonceCspEnabled} from "@/lib/security-headers";
import {inter, yekan} from "@/lib/font";
import {ThemeProvider} from "@/providers/theme-provider";
import "../globals.css";

type LayoutProps = {params: Promise<{locale: string}>};

export function generateStaticParams() {
    return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata({params}: LayoutProps): Promise<Metadata> {
    const {locale} = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const t = await getTranslations({locale, namespace: "Metadata"});
    return {title: {template: t("titleTemplate"), default: t("defaultTitle")}};
}

export default async function LocaleLayout({children, params}: LayoutProps & {children: React.ReactNode}) {
    const {locale} = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    setRequestLocale(locale);

    const nonce = nonceCspEnabled ? (await headers()).get("x-nonce") ?? undefined : undefined;
    const [navigation, cta, messages] = await Promise.all([
        getTranslations("Navbar"), getTranslations("Cta"), getMessages(),
    ]);
    const labels = {
        home: navigation("home"),
        solutions: navigation("solutions"),
        about: navigation("about"),
        horizon: navigation("horizon"),
        routeReview: navigation("routeReview"),
        knowledge: navigation("knowledge"),
        contact: navigation("contact"),
    };
    const dir = locale === "fa" ? "rtl" : "ltr";

    return (
        <html lang={locale} dir={dir} suppressHydrationWarning data-scroll-behavior="smooth"
              className={`${inter.variable} ${yekan.variable}`}>
            <body>
                <ThemeProvider nonce={nonce}>
                    <NextIntlClientProvider locale={locale} messages={{KnowledgePreview: messages.KnowledgePreview}}>
                        <OrganizationJsonLd />
                        <div className="site-theme">
                            <Navbar labels={labels} cta={{cta: cta("cta")}} />
                            <div className="bg-surface">{children}</div>
                            <Footer locale={locale} />
                        </div>
                    </NextIntlClientProvider>
                </ThemeProvider>
            </body>
        </html>
    );
}
