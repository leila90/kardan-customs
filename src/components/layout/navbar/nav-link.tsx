"use client";

import clsx from "clsx";
import Link from "next/link";
import { usePathname } from "next/navigation";

interface NavLinkProps {
    href: string;
    children: React.ReactNode;
}

export default function NavLink({
                                    href,
                                    children,
                                }: NavLinkProps) {
    const pathname = usePathname();

    const isActive =
        pathname === href ||
        pathname.startsWith(`${href}/`);

    return (
        <Link
            href={href}
            className={clsx(
                "relative py-2 transition-all duration-300  font-medium",

                isActive
                    ? "text-accent font-medium"
                    : "text-cream hover:text-accent"
            )}
        >
            {children}

            <span
                className={clsx(
                    "absolute start-0 bottom-0 h-0.5 rounded-pill bg-accent transition-all duration-300",

                    isActive
                        ? "w-full"
                        : "w-0"
                )}
            />
        </Link>
    );
}