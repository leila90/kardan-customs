"use client";

import {useId, type FormEvent} from "react";
import SectionAction from "@/components/ui/section-action";
import Button from "@/components/ui/button";

type ContactFormLabels = {
    heading: string;
    name: string;
    replyTo: string;
    subject?: string;
    message: string;
    submit: string;
    emailDraftNotice: string;
    namePlaceholder?: string;
    replyToPlaceholder?: string;
    messagePlaceholder?: string;
    agreement?: string;
};

export default function ContactForm({labels, email, classic = false}: {labels: ContactFormLabels; email: string; classic?: boolean}) {
    const id = useId();
    const fields = [
        {name: "name", label: labels.name, autoComplete: "name", placeholder: labels.namePlaceholder},
        {name: "replyTo", label: labels.replyTo, type: classic ? "email" : "text", placeholder: labels.replyToPlaceholder},
        ...(labels.subject ? [{name: "subject", label: labels.subject}] : []),
    ];

    function openEmailDraft(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        const subject = String(values.get("subject") ?? labels.heading).trim();
        const body = [
            `${labels.name}: ${values.get("name")}`,
            `${labels.replyTo}: ${values.get("replyTo")}`,
            "",
            String(values.get("message")).trim(),
        ].join("\r\n");

        window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    }

    return (
        <form
            className={classic ? "space-y-6" : "contact-form motion-part flex h-full flex-col space-y-4"}
            action={`mailto:${email}`}
            method="post"
            encType="text/plain"
            onSubmit={openEmailDraft}
            aria-describedby={`${id}-notice`}
        >
            {!classic && <h3 className="contact-form-heading mb-2 text-2xl font-bold text-foreground">{labels.heading}</h3>}
            <div className={classic ? "" : "grid gap-x-4 gap-y-3 sm:grid-cols-2"}>
                {fields.map((field) => (
                    <div key={field.name} className={!classic && field.name === "subject" ? "sm:col-span-2" : undefined}>
                        <label className="mb-2 block text-sm text-foreground" htmlFor={`${id}-${field.name}`}>{field.label}</label>
                        <input
                            className="ui-field"
                            id={`${id}-${field.name}`}
                            name={field.name}
                            type={field.type}
                            autoComplete={field.autoComplete}
                            placeholder={field.placeholder}
                            dir="auto"
                            required
                        />
                    </div>
                ))}
            </div>
            <div>
                <label className="mb-2 block text-sm text-foreground" htmlFor={`${id}-message`}>{labels.message}</label>
                <textarea className="ui-field resize-y" id={`${id}-message`} name="message" rows={3} placeholder={labels.messagePlaceholder} dir="auto" required />
            </div>
            <p id={`${id}-notice`} className="text-sm text-muted">{labels.emailDraftNotice}</p>
            <div className={classic ? "action-row items-center gap-4" : "action-row"}>
                {labels.agreement && <p className="me-auto max-w-xs text-sm text-muted">{labels.agreement}</p>}
                <Button type="submit" variant="ghost" className={classic ? "group button-wide ms-auto" : "group button-wide"}>
                    <SectionAction>{labels.submit}</SectionAction>
                </Button>
            </div>
        </form>
    );
}
