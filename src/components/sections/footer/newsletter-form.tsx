type NewsletterFormProps = {
    heading: string;
    placeholder: string;
    submitLabel: string;
};

/** No submit handler yet — needs a newsletter provider (e.g. Mailchimp/Resend) wired up before launch. */
export default function NewsletterForm({ heading, placeholder, submitLabel }: NewsletterFormProps) {
    return (
        <div className="col-span-2 flex min-w-0 flex-col items-center text-center md:items-start md:text-start">
            <h3 className="text-sm font-medium text-white">{heading}</h3>
            <form className="newsletter-field mt-4 flex h-13 w-full max-w-80 items-center gap-2 py-1.5 xl:max-w-none">
                <input
                    type="email"
                    name="email"
                    placeholder={placeholder}
                    required
                    className="h-full min-w-0 flex-1 bg-transparent ps-3 sm:ps-4 text-start text-sm text-white outline-none placeholder:text-xs placeholder:text-white/60"
                />
                <button type="submit" className="ui-button newsletter-submit shrink-0">
                    {submitLabel}
                </button>
            </form>
        </div>
    );
}
