import Container from "@/components/ui/container";

import NavbarLogo from "./navbar-logo";
import NavbarLinks from "./navbar-links";
import NavbarActions from "./navbar-actions";
import MobileMenu from "@/components/layout/navbar/mobile-menu";
import NavbarShell from "@/components/layout/navbar/navbar-shell";

interface Props {
    labels: Record<string, string>;
    cta: Record<string, string>;
}

export default function Navbar({
                                   labels,
                                   cta,
                               }: Props) {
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
                        <NavbarLinks labels={labels} />
                    </div>
                    <div className="hidden xl:block">
                        <NavbarActions cta={cta} />
                    </div>
                    <div className="xl:hidden">
                        <MobileMenu
                            labels={labels}
                            cta={cta}
                        />
                    </div>
                </div>
            </Container>
        </NavbarShell>
    );
}