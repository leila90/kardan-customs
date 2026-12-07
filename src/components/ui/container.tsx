import { ReactNode } from "react";

type ContainerProps = {
    children: ReactNode;
    className?: string;
};

export default function Container({
                                      children,
                                      className = "",
                                  }: ContainerProps) {
    return (
        <div
            className={`mx-auto w-full px-(--container-padding) lg:px-(--container-padding-lg) ${className}`}
            style={{
                maxWidth: "var(--container-max-width)",
            }}
        >
            {children}
        </div>
    );
}