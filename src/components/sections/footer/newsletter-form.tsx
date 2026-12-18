import {siteConfig} from "@/lib/site-config";

type NewsletterFormProps = {
    heading: string;
    placeholder: string;
    submitLabel: string;
};

export default function NewsletterForm({ heading, placeholder, submitLabel }: NewsletterFormProps) {
    return (
        <div className="mt-8 flex w-full min-w-0 max-w-sm flex-col items-center text-center md:items-start md:text-start">
            <h3 className="text-sm font-medium text-white">{heading}</h3>
            {siteConfig.newsletter ? (
                <a className="newsletter-field mt-4 flex h-13 w-full items-center justify-between gap-2 py-1.5" href={siteConfig.newsletter}>
                    <span className="ps-3 text-xs text-white/60 sm:ps-4">{placeholder}</span>
                    <span className="ui-button newsletter-submit shrink-0">{submitLabel}</span>
                </a>
            ) : <form className="newsletter-field mt-4 flex h-13 w-full items-center gap-2 py-1.5">
                <input
                    type="email"
                    name="email" disabled
                    placeholder={placeholder}
                    required
                    className="h-full min-w-0 flex-1 bg-transparent ps-3 sm:ps-4 text-start text-sm text-white outline-none placeholder:text-xs placeholder:text-white/60"
                />
                <button type="submit" disabled className="ui-button newsletter-submit shrink-0">
                    {submitLabel}
                </button>
            </form>}
        </div>
    );
}
