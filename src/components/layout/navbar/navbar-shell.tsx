interface Props {
    children: React.ReactNode;
}

export default function NavbarShell({
                                        children,
                                    }: Props) {
    return (
        <header className="fixed inset-x-0 top-3 z-50 px-3 sm:top-5 sm:px-5">
            <div className="ui-navigation relative w-full border backdrop-blur-xs sm:px-5">
                <div aria-hidden="true" className="navigation-decoration pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="navigation-glow absolute -top-8 left-1/2 h-16 w-3/4 -translate-x-1/2 blur-3xl" />
                    <div className="navigation-shine absolute start-1/6 top-0 h-px w-1/3" />
                </div>
                {children}
            </div>
        </header>
    );
}
