"use client";

import clsx from "clsx";

interface NavLinkProps {
    href: string;
    active: boolean;
    onNavigate?: () => void;
    children: React.ReactNode;
}

export default function NavLink({href, active, onNavigate, children}: NavLinkProps) {
    return (
        <a
            href={href}
            onClick={onNavigate}
            aria-current={active ? "location" : undefined}
            className={clsx(
                "relative flex min-h-11 items-center rounded-card px-3 transition-colors duration-300 max-xl:hover:bg-white/10 xl:inline xl:rounded-none xl:px-0 xl:py-2 xl:font-medium",
                active
                    ? "text-accent max-xl:bg-accent/10"
                    : "text-cream hover:text-accent"
            )}
        >
            {children}

            <span
                className={clsx(
                    "absolute start-0 bottom-0 hidden h-0.5 rounded-pill bg-accent transition-all duration-300 xl:block",
                    active
                        ? "w-full"
                        : "w-0"
                )}
            />
        </a>
    );
}
