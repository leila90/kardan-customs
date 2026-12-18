import type { Metadata } from "next";
import "../globals.css";
import {notFound} from "next/navigation";
import {hasLocale, Locale, NextIntlClientProvider} from 'next-intl';
import Navbar from "@/components/layout/navbar/navbar";
import {getTranslations} from "next-intl/server";
import Footer from "@/components/sections/footer/footer";
import {absoluteUrl, buildLanguageAlternates, siteConfig, type SiteLocale} from "@/lib/site-config";
import OrganizationJsonLd from "@/components/seo/organization-json-ld";
import {routing} from "@/i18n/routing";

type LayoutParams = { locale: Locale };

export function generateStaticParams() {
  return routing.locales.map((locale) => ({locale}));
}

export async function generateMetadata(
    {params}: {params: Promise<LayoutParams>}
): Promise<Metadata> {
  const {locale} = await params;
  const siteLocale = locale as SiteLocale;
  const t = await getTranslations({locale, namespace: "Metadata"});

  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      template: t("titleTemplate"),
      default: t("defaultTitle"),
    },
    description: t("description"),
    alternates: {
      canonical: absoluteUrl("", siteLocale),
      languages: buildLanguageAlternates(""),
    },
    openGraph: {
      type: "website",
      locale: locale === "fa" ? "fa_IR" : "en_US",
      siteName: siteConfig.name,
      title: t("defaultTitle"),
      description: t("description"),
      url: absoluteUrl("", siteLocale),
      images: [{url: absoluteUrl("/logo.png"), alt: t("ogAlt")}],
    },
    twitter: {
      card: "summary_large_image",
      title: t("defaultTitle"),
      description: t("description"),
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {index: true, follow: true},
    },
  };
}

export default async function LocaleLayout({
                                           children,
                                           params
                                         }: {
  children: React.ReactNode;
  params: Promise<{locale: Locale}>
}) {

  const {locale} = await params;

    if (!hasLocale(routing.locales, locale)) notFound();
    const t = await getTranslations("Navbar");
    const tCta = await getTranslations("Cta");

    const labels = {
        home: t("home"),
        solutions: t("solutions"),
        about: t("about"),
        horizon: t("horizon"),
        routeReview: t("routeReview"),
        knowledge: t("knowledge"),
        contact: t("contact")
    };
    const cta = {
        cta: tCta("cta")
    };

  return (
      <NextIntlClientProvider>
      <OrganizationJsonLd />
      <div
          className="site-theme"
          lang={locale}
          dir={locale === "fa" ? "rtl" : "ltr"}
      >
          <Navbar
              labels={labels}
              cta={cta}
          />
          <div className="bg-surface">
              {children}
          </div>
          <Footer locale={locale} />
      </div>
      </NextIntlClientProvider>

  );
}
