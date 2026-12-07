export default function HeroFooter() {
    return (
        <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 top-1/2 hero-boundary overflow-hidden rounded-t-card bg-surface"
        >
            <div className="absolute inset-0 hero-footer-art bg-cover bg-top bg-no-repeat opacity-40" />
        </div>
    );
}
