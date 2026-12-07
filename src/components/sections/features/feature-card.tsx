import Image from "next/image";

type FeatureCardProps = {
    title: string;
    desc: string;
    icon: string;
    className?: string;
};

export default function FeatureCard({ title, desc, icon, className = "" }: FeatureCardProps) {
    return (
        <div className={`cursor-pointer px-2 py-6 text-center transition-transform hover:-translate-y-1 hover:bg-ink/50 sm:px-4 sm:py-10 ${className}`}>
            <div className="flex justify-center">
                <Image src={icon} width={50} height={50} alt="" aria-hidden="true" className="h-16 w-16" />
            </div>

            <h3 className="mt-4 text-lg font-semibold text-foreground">
                {title}
            </h3>
            {/*<div className="my-5 h-px w-full bg-linear-to-r from-outline/0 via-outline to-outline/0" />*/}
            <p className="text-sm leading-relaxed text-secondary-text">
                {desc}
            </p>
        </div>
    );
}
