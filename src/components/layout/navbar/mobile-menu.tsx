"use client";

import {useId, useState} from "react";
import {Menu, X} from "lucide-react";
import {useLocale} from "next-intl";

import ThemeToggle from "@/components/ui/theme-toggle";
import LanguageSwitcher from "@/components/ui/language-switcher";
import NavbarLinks, {type NavbarLinksProps} from "./navbar-links";

interface MobileMenuProps extends NavbarLinksProps {
    cta: Record<string, string>;
    contactHref: string;
}

export default function MobileMenu({cta, contactHref, ...links}: MobileMenuProps) {
    const [isOpen, setIsOpen] = useState(false);
    const menuId = useId();
    const locale = useLocale();
    const isPersian = locale === "fa";
    const Icon = isOpen ? X : Menu;

    return (
        <div onKeyDown={(event) => {
            if (event.key === "Escape") setIsOpen(false);
        }}>
            <button
                type="button"
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
                aria-controls={menuId}
                aria-label={isPersian ? "\u0645\u0646\u0648\u06cc \u0633\u0627\u06cc\u062a" : "Site menu"}
                className="flex size-11 items-center justify-center rounded-card"
            >
                <Icon size={24} aria-hidden="true" />
            </button>

            <div
                id={menuId}
                hidden={!isOpen}
                className="absolute inset-x-0 top-full mt-2 nav-menu-height overflow-y-auto overscroll-contain rounded-card border border-accent/20 bg-black p-4 text-white shadow-xl"
            >
                <NavbarLinks {...links} onNavigate={() => setIsOpen(false)} />

                <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-white/10 px-3 pt-4">
                    <ThemeToggle />
                    <LanguageSwitcher />
                </div>

                <div className="mt-4 px-3 pb-2">
                    <a href={contactHref} onClick={() => setIsOpen(false)} className="ui-button button-outline border-accent bg-transparent px-5 text-accent hover:bg-accent/5">
                        {cta.cta}
                    </a>
                </div>
            </div>
        </div>
    );
}
