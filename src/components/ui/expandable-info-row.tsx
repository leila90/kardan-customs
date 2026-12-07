"use client";

import { useState } from "react";
import { ArrowUpLeft } from "lucide-react";
import Image from "next/image";

interface ExpandableInfoRowProps {
    title: string;
    description: string;
}

export default function ExpandableInfoRow({
                                              title,
                                              description,
                                          }: ExpandableInfoRowProps) {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div
            className="flex w-full my-4"
        >  {/* Icon */}
            <div className="mx-2 relative flex h-15 w-15 shrink-0 items-center justify-center">

                <span
                    className={`
                                absolute
                                h-15
                                w-15
                                rounded-control
                                bg-accent/15
                                blur-xl

                                transition-all
                                duration-1000
                                ease-out

                                ${
                        isOpen
                            ? "scale-110 opacity-100"
                            : "scale-90 opacity-70"
                    }
                            `}
                />

                <span
                    className={`
                                relative
                                flex
                                h-15
                                w-15
                                items-center
                                justify-center
                                overflow-hidden
                                rounded-control

                                border
                                border-accent/70

                                bg-(image:--gradient-metal-bead)

                                shadow-accent

                                transition-transform
                                duration-1000
                                ease-smooth

                                group-hover:scale-105
                            `}
                >
                            <Image
                                src="/images/hero/gold-logo-lux.png"
                                alt=""
                                width={35}
                                height={35}
                                priority
                                className="h-auto w-9 object-contain"
                            />
                        </span>
            </div>
            <div

                onMouseEnter={() => setIsOpen(true)}
                onMouseLeave={() => setIsOpen(false)}
                className={`
                cursor-pointer
                    group
                    relative
                    flex
                    h-15
                    max-w-full
                    items-center
                    overflow-hidden
                    rounded-control

                    border
                    border-accent

                    bg-(image:--gradient-metal-row)

                    shadow-sm

                    backdrop-blur-xl

                    transition-all
                    duration-1000
                    ease-smooth

                    ${
                    isOpen
                        ? `
                                w-full
                                shadow-lg
                            `
                        : `
                                w-fit
                                shadow-sm
                            `
                }
                `}
            >

                <span
                    className={`
                        pointer-events-none
                        absolute
                        -inset-y-1/3
                        -left-1/5
                        z-0
                        w-24
                        rotate-15
                        bg-gradient-to-r
                        from-transparent
                        via-white/10
                        to-transparent
                        blur-sm

                        transition-transform
                        duration-slow
                        ease-smooth

                        ${
                        isOpen
                            ? "translate-x-full"
                            : "translate-x-0"
                    }
                    `}
                />

                <div className="relative z-10 flex h-full min-w-0 w-full items-center">

                    <div
                        className={`
                            shrink-0
                            whitespace-nowrap
                            pe-5

                            text-lg
                            font-semibold
                            tracking-tight
                            text-accent

                            transition-all
                            duration-700
                            ease-out

                            ${
                            isOpen
                                ? "text-gold"
                                : "text-accent"
                        }
                        `}
                    >
                        {title}
                    </div>

                    {isOpen ? <div
                        className={`
                            mx-5
                            h-9
                            w-px
                            shrink-0

                            bg-gradient-to-b
                            from-transparent
                            via-accent
                            to-transparent

                            transition-all
                            duration-700
                            ease-out
                             "scale-y-100 opacity-100"
                        }
                        `}
                    /> : null}

                    <div
                        className={`
                            min-w-0
                            flex-1
                            overflow-hidden

                            transition-all
                            duration-slow
                            ease-smooth
                            ${
                            isOpen
                                ? "opacity-100"
                                : "max-w-0 opacity-0"
                        }
                        `}
                    >
                        <div
                            className={`
                                min-w-0
                                px-5

                                text-base
                                leading-6
                                text-white/75

                                transition-all
                                duration-slow
                                ease-smooth

                                ${
                                isOpen
                                    ? "translate-x-0 blur-0"
                                    : "translate-x-4 blur-xs"
                            }
                            `}
                        >
                            {description}
                        </div>
                    </div>

                    <div
                        className={`
                            flex
                            shrink-0
                            items-center
                            px-5

                            text-accent

                            transition-all
                            duration-slow
                            ease-smooth

                            ${
                            isOpen
                                ? "translate-x-0 opacity-100"
                                : "-translate-x-3 opacity-0"
                        }
                        `}
                    >
                        <ArrowUpLeft
                            size={17}
                            strokeWidth={1.7}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}