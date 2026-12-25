"use client";

import {useEffect, useId, useRef, useState} from "react";
import {useLocale} from "next-intl";
import clsx from "clsx";
import {usePathname, useRouter} from "@/i18n/navigation";

type Language = {
    code: "fa" | "en";
    label: string;
    flag: React.ReactNode;
};

const LANGUAGES: Language[] = [
    {
        code: "fa",
        label: "فارسی",
        flag: (
            <svg aria-hidden="true" className="size-4 rounded-pill" viewBox="0 0 512 512">
                <path fill="var(--color-flag-iran-green)" d="M0 0h512v170.7H0z" />
                <path fill="var(--color-solid-light)" d="M0 170.7h512v170.6H0z" />
                <path fill="var(--color-flag-iran-red)" d="M0 341.3h512V512H0z" />
            </svg>
        ),
    },
    {
        code: "en",
        label: "English",
        flag: (
            <svg className="shrink-0 size-3.5 rounded-pill" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"
                 viewBox="0 0 512 512">
                <g fillRule="evenodd">
                    <g strokeWidth="1pt">
                        <path fill="var(--color-flag-us-red)"
                              d="M0 0h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0z"
                              transform="scale(3.9385)"/>
                        <path fill="var(--color-solid-light)"
                              d="M0 10h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0zm0 20h247v10H0z"
                              transform="scale(3.9385)"/>
                    </g>
                    <path fill="var(--color-flag-us-blue)" d="M0 0h98.8v70H0z" transform="scale(3.9385)"/>
                    <path fill="var(--color-solid-light)"
                          d="M8.2 3l1 2.8H12L9.7 7.5l.9 2.7-2.4-1.7L6 10.2l.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7L74 8.5l-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 7.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 24.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 21.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 38.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 35.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 52.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 49.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm-74.1 7l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7H65zm16.4 0l1 2.8H86l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm-74 7l.8 2.8h3l-2.4 1.7.9 2.7-2.4-1.7L6 66.2l.9-2.7-2.4-1.7h3zm16.4 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8H45l-2.4 1.7 1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9zm16.4 0l1 2.8h2.8l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h3zm16.5 0l.9 2.8h2.9l-2.3 1.7.9 2.7-2.4-1.7-2.3 1.7.9-2.7-2.4-1.7h2.9zm16.5 0l.9 2.8h2.9L92 63.5l1 2.7-2.4-1.7-2.4 1.7 1-2.7-2.4-1.7h2.9z"
                          transform="scale(3.9385)"/>
                </g>
            </svg>
        ),
    }
];

export default function LanguageSwitcher() {
    const [open, setOpen] = useState(false);
    const wrapper = useRef<HTMLDivElement>(null);
    const trigger = useRef<HTMLButtonElement>(null);
    const menuItems = useRef<Array<HTMLButtonElement | null>>([]);
    const keyboardOpen = useRef(false);
    const panelId = useId();
    const locale = useLocale();
    const pathname = usePathname();
    const router = useRouter();
    const active = LANGUAGES.find((language) => language.code === locale);

    useEffect(() => {
        if (!open) return;
        if (keyboardOpen.current) {
            const selected = LANGUAGES.findIndex(({code}) => code === locale);
            menuItems.current[Math.max(0, selected)]?.focus();
        }
        function closeOutside(event: PointerEvent) {
            if (!wrapper.current?.contains(event.target as Node)) setOpen(false);
        }
        document.addEventListener("pointerdown", closeOutside);
        return () => document.removeEventListener("pointerdown", closeOutside);
    }, [open, locale]);

    return (
        <div ref={wrapper} className="relative inline-flex lang" onBlur={(event) => {
            if (open && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
        }} onKeyDown={(event) => {
            if (!open) return;
            if (event.key === "Escape") {
                event.stopPropagation();
                setOpen(false);
                trigger.current?.focus();
                return;
            }

            const current = menuItems.current.findIndex((item) => item === event.target);
            const count = LANGUAGES.length;
            let next: number;
            switch (event.key) {
                case "ArrowDown": next = (current + 1) % count; break;
                case "ArrowUp": next = current <= 0 ? count - 1 : current - 1; break;
                case "Home": next = 0; break;
                case "End": next = count - 1; break;
                default: return;
            }
            event.preventDefault();
            menuItems.current[next]?.focus();
        }}>
            <button type="button" ref={trigger} aria-haspopup="menu" aria-expanded={open} aria-controls={panelId}
                    aria-label={locale === "fa" ? "زبان سایت" : "Site language"}
                    onClick={(event) => {
                        keyboardOpen.current = event.detail === 0;
                        setOpen((value) => !value);
                    }}
                    className="language-trigger inline-flex w-30 items-center gap-2 rounded-control px-3 py-3 text-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
                {active?.flag}
                <span>{active?.label}</span>
                <svg aria-hidden="true" className={clsx("size-4 transition-transform ms-2", open && "rotate-180")}
                     viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="m6 9 6 6 6-6" />
                </svg>
            </button>
            <div id={panelId} role="menu" inert={!open} aria-hidden={!open}
                 className={clsx(
                     "absolute end-0 z-10 mt-2 w-30 rounded-card bg-dropdown p-1 text-dropdown-label shadow-lg",
                     open ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-95",
                 )}>
                {LANGUAGES.map((language, index) => (
                    <button
                        key={language.code}
                        type="button"
                        role="menuitem"
                        lang={language.code}
                        tabIndex={-1}
                        aria-current={language.code === locale ? "page" : undefined}
                        ref={(item) => {menuItems.current[index] = item;}}
                        onClick={() => {
                            setOpen(false);
                            trigger.current?.focus();
                            if (language.code !== locale) router.push(pathname, {locale: language.code});
                        }}
                        className={clsx(
                            "flex w-full items-center gap-2 rounded-control px-3 py-2 text-sm",
                            "hover:bg-dropdown-active",
                            language.code === locale && "bg-dropdown-active font-medium",
                        )}
                    >
                        {language.flag}
                        {language.label}
                    </button>
                ))}
            </div>
        </div>
    );
}
