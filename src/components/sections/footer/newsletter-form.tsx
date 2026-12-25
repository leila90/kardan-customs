import {siteConfig} from "@/lib/site-config";

export default function NewsletterForm({heading, submitLabel}: {heading: string; submitLabel: string}) {
    if (!siteConfig.newsletter) return null;
    return (
        <div className="mt-8 flex w-full max-w-sm flex-col items-center text-center md:items-start md:text-start">
            <h3 className="text-sm font-medium text-white">{heading}</h3>
            <a className="ui-button newsletter-submit mt-3" href={siteConfig.newsletter}>{submitLabel}</a>
        </div>
    );
}
