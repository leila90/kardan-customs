import Button from "@/components/ui/button";
import LanguageSwitcher from "@/components/ui/language-switcher";

interface Props {
    cta: Record<string, string>;
}

export default function NavbarActions({
                                          cta,
                                      }: Props) {
    return (
        <div className="flex items-center gap-3">
            <LanguageSwitcher />

            <Button variant="ghost" className="navigation-action">
                {cta['cta']}
            </Button>
        </div>
    );
}
