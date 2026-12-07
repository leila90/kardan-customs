"use client";

import {useState} from "react";
import {ArrowRight} from "lucide-react";

export type ClassicCooperationStep = {
    number: string;
    title: string;
    description: string;
    outcomeLabel: string;
    outcome: string;
};

export default function ClassicCooperationSteps({steps}: {steps: ClassicCooperationStep[]}) {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
            {steps.map((step, index) => (
                <div key={step.number} className="relative">
                    <button
                        type="button"
                        aria-pressed={activeIndex === index}
                        onClick={() => setActiveIndex(index)}
                        className="ui-selection group flex h-full w-full flex-col p-5 text-start sm:min-h-64 sm:p-6"
                    >
                        <div className="mb-7 flex w-full items-center justify-between">
                            <span className="font-mono text-3xl font-light tracking-tight text-accent/55 group-aria-pressed:text-accent">
                                {step.number}
                            </span>
                            <span aria-hidden="true" className="size-2 rounded-pill bg-white/20 group-aria-pressed:bg-accent group-aria-pressed:shadow-accent" />
                        </div>
                        <h3 className="text-base font-semibold leading-7 text-foreground sm:text-lg">{step.title}</h3>
                        <p className="mt-3 text-sm leading-7 text-muted">{step.description}</p>
                        <div className="mt-auto w-full pt-7 text-end">
                            <span className="mb-3 block h-px bg-white/10" />
                            <p className="mb-2 text-caption font-medium text-accent">{step.outcomeLabel}</p>
                            <p className="text-xs leading-6 text-muted">{step.outcome}</p>
                        </div>
                    </button>
                    {index < steps.length - 1 && (
                        <ArrowRight aria-hidden="true" className="pointer-events-none absolute -end-4 top-1/2 z-10 hidden size-5 -translate-y-1/2 text-accent/65 rtl:rotate-180 xl:block" />
                    )}
                </div>
            ))}
        </div>
    );
}
