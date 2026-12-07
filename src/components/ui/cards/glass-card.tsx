import type {ReactNode} from "react";
import clsx from "clsx";

export interface GlassCardProps {
    children: ReactNode;
    className?: string;
    tone?: "neutral" | "accent" | "hero";
}

export default function GlassCard({children, className, tone = "neutral"}: GlassCardProps) {
    return (
        <div data-tone={tone} className={clsx("ui-glass", className)}>
            <div className="relative">{children}</div>
        </div>
    );
}
