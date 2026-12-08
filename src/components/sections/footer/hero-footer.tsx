export default function HeroFooter() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hero-boundary overflow-hidden bg-gradient-to-t from-black via-5% to-(--amber)/10 border-t border-(--amber) rounded-t-4xl"
        >
            <div className="absolute inset-0 hero-footer-art hero-footer-fade bg-cover bg-top bg-no-repeat opacity-40" />
        </div>
    );
}
