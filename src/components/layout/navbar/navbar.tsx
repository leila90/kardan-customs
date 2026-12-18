"use client";

import {useEffect, useState} from "react";
import {useLocale} from "next-intl";
import {usePathname} from "@/i18n/navigation";
import Container from "@/components/ui/container";
import {navItems} from "./nav-items";

import NavbarLogo from "./navbar-logo";
import NavbarLinks from "./navbar-links";
import NavbarActions from "./navbar-actions";
import MobileMenu from "@/components/layout/navbar/mobile-menu";
import NavbarShell from "@/components/layout/navbar/navbar-shell";

interface Props {
    labels: Record<string, string>;
    cta: Record<string, string>;
}

function useActiveSection(isHome: boolean) {
    const [active, setActive] = useState<string>("hero");

    useEffect(() => {
        if (!isHome) return;

        const ids = new Set<string>(navItems.map(item => item.sectionId));
        let frame = 0;
        const update = () => {
            frame = 0;
            // Read in page order, which differs from the order of the links.
            const line = Math.min(260, Math.max(136, window.innerHeight * 0.32));
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
            let current = "hero";
            for (const section of document.querySelectorAll("main > section[id]")) {
                if (!ids.has(section.id)) continue;
                if (!atEnd && section.getBoundingClientRect().top > line) break;
                current = section.id;
            }
            setActive(current);
        };
        const schedule = () => {
            if (!frame) frame = requestAnimationFrame(update);
        };

        const observer = new ResizeObserver(schedule);
        observer.observe(document.body);
        schedule();
        window.addEventListener("scroll", schedule, {passive: true});
        window.addEventListener("resize", schedule);
        return () => {
            observer.disconnect();
            cancelAnimationFrame(frame);
            window.removeEventListener("scroll", schedule);
            window.removeEventListener("resize", schedule);
        };
    }, [isHome]);

    return isHome ? active : null;
}

export default function Navbar({
                                   labels,
                                   cta,
                               }: Props) {
    const locale = useLocale();
    const isHome = usePathname() === "/";
    const home = isHome ? "" : `/${locale}`;
    const active = useActiveSection(isHome);
    const contactHref = `${home}#work-with-kardan`;

    return (
        <NavbarShell>
            <Container>
                <div
                    className="flex
            items-center
            justify-between
            h-16 gap-3 lg:h-20">
                    <NavbarLogo />
                    <div className="hidden xl:block">
                        <NavbarLinks labels={labels} home={home} active={active} />
                    </div>
                    <div className="hidden xl:block">
                        <NavbarActions cta={cta} contactHref={contactHref} />
                    </div>
                    <div className="xl:hidden">
                        <MobileMenu
                            home={home}
                            active={active}
                            contactHref={contactHref}
                            labels={labels}
                            cta={cta}
                        />
                    </div>
                </div>
            </Container>
        </NavbarShell>
    );
}
