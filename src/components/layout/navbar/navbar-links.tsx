"use client";

import NavLink from "./nav-link";
import { navItems } from "./nav-items";

export interface NavbarLinksProps {
    labels: Record<string, string>;
    home: string;
    active: string | null;
    onNavigate?: () => void;
}

export default function NavbarLinks({labels, home, active, onNavigate}: NavbarLinksProps) {
    return (
        <nav>
            <ul className="xl:flex xl:items-center xl:gap-5">
                {navItems.map(({key, sectionId}) => (
                    <li key={key}>
                        <NavLink href={`${home}#${sectionId}`} active={active === sectionId} onNavigate={onNavigate}>
                            {labels[key]}
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );
}
