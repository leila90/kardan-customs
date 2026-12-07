type Props = {
    title: string;
    description: string;
};

export default function HeroFloatingCard({
                                             title,
                                             description,
                                         }: Props) {
    return (
        <div
            className="
                rounded-card
                border
                border-outline
                bg-white/90
                backdrop-blur
                p-4
                shadow-xl
                max-w-60
            "
        >
            <div className="flex items-center gap-2">
                <span
                    className="
                        flex
                        size-6
                        items-center
                        justify-center
                        rounded-pill
                        bg-support
                        text-white
                        text-xs
                    "
                >
                    ✓
                </span>

                <h3 className="font-semibold">
                    {title}
                </h3>
            </div>

            <p
                className="
                    mt-2
                    text-sm
                    text-secondary-text
                "
            >
                {description}
            </p>
        </div>
    );
}