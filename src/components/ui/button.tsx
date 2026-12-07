import { ButtonHTMLAttributes } from "react";
import clsx from "clsx";

type ButtonVariant =
    | "primary"
    | "secondary"
    | "ghost";

interface ButtonProps
    extends ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: ButtonVariant;
}

export default function Button({
                                   children,
                                   className,
                                   variant = "primary",
                                   ...props
                               }: ButtonProps) {
    return (
        <button
            className={clsx(
                "ui-button",
                {
                    "button-primary": variant === "primary",
                    "button-secondary": variant === "secondary",
                    "button-outline": variant === "ghost",
                },

                className
            )}
            {...props}
        >
            {children}
        </button>
    );
}