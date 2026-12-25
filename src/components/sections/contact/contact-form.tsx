"use client";

import {useEffect, useId, useRef, useState, type FormEvent} from "react";
import {Link} from "@/i18n/navigation";
import {contactAction, fields, limits, parseContact} from "@/lib/contact";
import {privacyPath} from "@/lib/site-pages";
import Button from "@/components/ui/button";

type Failure = "invalid" | "captcha" | "unavailable" | "error" | "limit";
type Labels = Record<Failure | keyof typeof limits | "pending" | "success" | "submit" | "directNotice" |
    "privacyLink" | "verificationLoading" | "verificationRetry", string>;

type Turnstile = {
    render: (node: HTMLElement, options: {
        sitekey: string;
        action: string;
        language: string;
        size: "compact" | "normal";
        callback: (token: string) => void;
        "expired-callback": () => void;
        "error-callback": () => void;
        "response-field": boolean;
    }) => string;
    remove: (id: string) => void;
    reset: (id: string) => void;
};

type TurnstileWindow = Window & {turnstile?: Turnstile};

function failureLabel(error: unknown): Failure {
    if (error === "invalid" || error === "captcha" || error === "unavailable" || error === "limit") return error;
    return "error";
}

export default function ContactForm({siteKey, locale, labels}: {siteKey: string; locale: string; labels: Labels}) {
    const id = useId();
    const container = useRef<HTMLDivElement>(null);
    const widgetId = useRef<string | null>(null);
    const submission = useRef(false);
    const [token, setToken] = useState("");
    const [ready, setReady] = useState(false);
    const [challengeFailed, setChallengeFailed] = useState(false);
    const [challengeAttempt, setChallengeAttempt] = useState(0);
    const [pending, setPending] = useState(false);
    const [status, setStatus] = useState<Failure | "success" | null>(null);

    useEffect(() => {
        const browser = window as TurnstileWindow;
        let script: HTMLScriptElement | undefined;
        function render() {
            if (!container.current || !browser.turnstile) {
                setChallengeFailed(true);
                return;
            }
            try {
                widgetId.current = browser.turnstile.render(container.current, {
                    sitekey: siteKey,
                    action: contactAction,
                    language: locale,
                    size: container.current.clientWidth < 300 ? "compact" : "normal",
                    callback: (value) => {
                        setChallengeFailed(false);
                        setToken(value);
                    },
                    "expired-callback": () => {
                        setToken("");
                        setChallengeFailed(true);
                    },
                    "error-callback": () => {
                        setToken("");
                        setChallengeFailed(true);
                    },
                    "response-field": false,
                });
                setReady(true);
            } catch {
                setChallengeFailed(true);
            }
        }

        if (browser.turnstile) {
            render();
        } else {
            script = document.createElement("script");
            script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
            script.async = true;
            script.onload = render;
            script.onerror = () => setChallengeFailed(true);
            document.head.appendChild(script);
        }
        return () => {
            if (script) {
                script.onload = null;
                script.onerror = null;
                script.remove();
            }
            if (widgetId.current !== null) browser.turnstile?.remove(widgetId.current);
            widgetId.current = null;
        };
    }, [siteKey, locale, challengeAttempt]);

    async function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        if (!token || submission.current) return;
        const form = event.currentTarget;
        const values = Object.fromEntries(new FormData(form));
        const message = parseContact(values);
        if (!message) {
            setStatus("invalid");
            return;
        }

        submission.current = true;
        setPending(true);
        setStatus(null);
        try {
            const response = await fetch("/api/contact", {
                method: "POST",
                headers: {"Content-Type": "application/json"},
                body: JSON.stringify({...message, website: values.website, token}),
                signal: AbortSignal.timeout(25000),
            });
            const result = await response.json();
            if (response.ok && result.sent === true) {
                form.reset();
                setStatus("success");
            } else {
                setStatus(failureLabel(result.error));
            }
        } catch {
            setStatus("error");
        } finally {
            const widget = widgetId.current;
            if (widget !== null) (window as TurnstileWindow).turnstile?.reset(widget);
            setToken("");
            setPending(false);
            submission.current = false;
        }
    }

    return (
        <form className="contact-form motion-part flex flex-col gap-4" action="/api/contact" method="post" onSubmit={submit}
              aria-describedby={`${id}-notice`} aria-busy={pending}>
            <p id={`${id}-notice`} className="text-sm text-muted">{labels.directNotice}</p>
            <div className="grid gap-3 sm:grid-cols-2">
                {fields.map((field) => (
                    <div key={field} className={field === "subject" || field === "message" ? "sm:col-span-2" : undefined}>
                        <label className="mb-2 block text-sm text-foreground" htmlFor={`${id}-${field}`}>{labels[field]}</label>
                        {field === "message" ? (
                            <textarea className="ui-field resize-y" id={`${id}-${field}`} name={field} rows={3} dir="auto"
                                      minLength={2} maxLength={limits[field]} required />
                        ) : (
                            <input className="ui-field" id={`${id}-${field}`} name={field} dir="auto"
                                   autoComplete={field === "name" ? "name" : undefined}
                                   minLength={2} maxLength={limits[field]} required />
                        )}
                    </div>
                ))}
            </div>
            <input type="text" name="website" autoComplete="off" tabIndex={-1} hidden />
            <div ref={container} className="min-w-0" />
            {!ready && !challengeFailed && <p className="text-sm text-muted" role="status">{labels.verificationLoading}</p>}
            {challengeFailed && (
                <button type="button" className="self-start text-accent underline" onClick={() => {
                    setToken("");
                    setReady(false);
                    setChallengeFailed(false);
                    setChallengeAttempt((attempt) => attempt + 1);
                }}>{labels.verificationRetry}</button>
            )}
            <Link href={`/${privacyPath}`} className="self-start text-sm text-accent underline">{labels.privacyLink}</Link>
            {status && <p className="text-sm text-foreground" role="status">{labels[status]}</p>}
            <Button type="submit" variant="ghost" disabled={!token || pending} className="button-wide self-start disabled:opacity-50">
                {pending ? labels.pending : labels.submit}
            </Button>
        </form>
    );
}
