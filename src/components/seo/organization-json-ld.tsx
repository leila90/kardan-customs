import {getTranslations} from "next-intl/server";
import { absoluteUrl, siteConfig } from "@/lib/site-config";
import { safeJsonLd } from "@/lib/safe-json-ld";

/**
 * Renders the Organization structured data (schema.org/Organization) once,
 * site-wide. Search engines use this to build the knowledge-panel style
 * result and to attribute all pages to the same brand entity.
 */
export default async function OrganizationJsonLd() {
    const t = await getTranslations("Contact");
    const data = {
        "@context": "https://schema.org",
        "@type": "Organization",
        name: siteConfig.name,
        alternateName: siteConfig.shortName,
        url: siteConfig.url,
        logo: absoluteUrl(siteConfig.organization.logoPath),
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phones[0],
        address: {"@type": "PostalAddress", streetAddress: t("officeAddress"), addressCountry: "IR"},
        sameAs: Object.values(siteConfig.social).filter(Boolean),
    };

    return (
        <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{__html: safeJsonLd(data)}}
        />
    );
}
