import LanguageSwitcher from "@/components/ui/language-switcher";

interface Props {
    cta: Record<string, string>;
    contactHref: string;
}

export default function NavbarActions({
                                          cta,
                                          contactHref,
                                      }: Props) {
    return (
        <div className="flex items-center gap-3">
            <LanguageSwitcher />

            <a href={contactHref} className="ui-button button-outline navigation-action">
                {cta['cta']}
            </a>
        </div>
    );
}
