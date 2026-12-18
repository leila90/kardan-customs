import Image from "next/image";

type RealCasesCardProps = {
    title: string;
    description: string;
    image: string;
    imageAlt: string;
    href?: string;
    textVariant?: "default" | "prominent";
};

export function RealCasesCard({title, description, image, imageAlt, href, textVariant = "default"}: RealCasesCardProps) {
    const prominentText = textVariant === "prominent";

    const Card = href ? "a" : "div";

    return (
        <Card
            href={href}
            className="case-card group relative isolate flex h-50 w-full overflow-hidden p-2 shadow-sm transition-all duration-500 ease-smooth hover:-translate-y-0.5 hover:shadow-lg"
        >
            <div className={`case-image-blend relative h-full shrink-0 ${prominentText ? "w-1/2" : "w-3/5"}`}>
                <Image
                    src={image}
                    alt={imageAlt}
                    unoptimized
                    fill
                    sizes="(max-width: 768px) 55vw, (max-width: 1280px) 30vw, 220px"
                    className="object-cover transition-transform duration-700 ease-smooth group-hover:scale-110"
                />
            </div>

            <div className={`relative ${prominentText ? "-ms-8" : "-ms-12"} flex min-w-0 flex-1 flex-col justify-center px-2 py-3 text-center`}>
                <h3 className={prominentText
                    ? "line-clamp-3 text-lg font-bold leading-relaxed text-white sm:text-xl"
                    : "line-clamp-3 text-label font-semibold leading-relaxed text-foreground"}>
                    {title}
                </h3>
                <p className={prominentText
                    ? "mt-3 line-clamp-3 text-xs leading-7 text-white/75 sm:text-sm sm:leading-8"
                    : "mt-1.5 line-clamp-3 text-micro leading-loose text-muted"}>
                    {description}
                </p>
            </div>

            <span
                aria-hidden="true"
                className="pointer-events-none absolute -inset-y-full -left-1/2 w-1/4 rotate-15 bg-linear-to-r from-transparent via-white/7 to-transparent opacity-0 transition-all duration-700 ease-smooth group-hover:left-full group-hover:opacity-100"
            />
        </Card>
    );
}
