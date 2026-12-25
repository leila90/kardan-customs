import {hasLocale} from "next-intl";
import {getTranslations, setRequestLocale} from "next-intl/server";
import {notFound} from "next/navigation";
import Container from "@/components/ui/container";
import {Link} from "@/i18n/navigation";
import {routing} from "@/i18n/routing";
import {pageMetadata} from "@/lib/page-metadata";
import {privacyPath} from "@/lib/site-pages";

type Props = {params: Promise<{locale: string}>};

export async function generateMetadata({params}: Props) {
    const {locale} = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    const t = await getTranslations({locale, namespace: "Privacy"});
    return pageMetadata({locale, path: privacyPath, title: t("title"), description: t("description")});
}

export default async function PrivacyPage({params}: Props) {
    const {locale} = await params;
    if (!hasLocale(routing.locales, locale)) notFound();
    setRequestLocale(locale);
    const t = await getTranslations("Privacy");

    return (
        <main>
            <Container className="py-24">
                <article className="mx-auto max-w-3xl space-y-8">
                    <h1 className="heading-1 text-foreground">{t("title")}</h1>
                    <p className="leading-relaxed text-muted">{t("description")}</p>
                    {(["contact", "services", "settings"] as const).map((section) => (
                        <section key={section}>
                            <h2 className="heading-3 text-foreground">{t(`${section}Title`)}</h2>
                            <p className="mt-3 leading-relaxed text-secondary-text">{t(section)}</p>
                        </section>
                    ))}
                    <p className="leading-relaxed text-secondary-text">{t("questions")}</p>
                    <Link href="/#work-with-kardan" className="font-medium text-accent underline">{t("contactLink")}</Link>
                </article>
            </Container>
        </main>
    );
}
