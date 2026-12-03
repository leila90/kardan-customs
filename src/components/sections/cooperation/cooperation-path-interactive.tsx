 "use client";

import { useState } from "react";

export type CooperationStep = {
  number: string;
  title: string;
  description: string;
  outcomeLabel: string;
  outcome: string;
};

type Props = {
  steps: CooperationStep[];
};

export default function CooperationPathInteractive({ steps }: Props) {
  const [activeStep, setActiveStep] = useState(0);

  return (
    <div className="relative" dir="rtl">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
        {steps.map((step, index) => {
          const isActive = activeStep === index;

          return (
            <div key={step.number} className="relative">
              <button
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveStep(index)}
                className={[
                  "group flex h-full min-h-64 w-full flex-col rounded-2xl border p-5 text-right transition-all duration-300 sm:p-6",
                  isActive
                    ? "border-(--color-accent)/65 bg-white/[0.055] shadow-[0_0_35px_rgba(184,148,76,0.09)]"
                    : "border-white/10 bg-white/[0.025] hover:border-white/20 hover:bg-white/[0.045]",
                ].join(" ")}
              >
                <div className="mb-7 flex w-full items-center justify-between">
                  <span
                    className={[
                      "font-mono text-3xl font-light tracking-tight transition-colors duration-300",
                      isActive
                        ? "text-(--color-accent)"
                        : "text-(--color-accent)/55",
                    ].join(" ")}
                  >
                    {step.number}
                  </span>
                  <span
                    className={[
                      "h-2 w-2 rounded-full transition-all duration-300",
                      isActive
                        ? "bg-(--color-accent) shadow-[0_0_12px_rgba(184,148,76,0.7)]"
                        : "bg-white/20",
                    ].join(" ")}
                  />
                </div>

                <h3 className="text-base font-semibold leading-7 text-(--color-text-primary) sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-(--color-text-muted)">
                  {step.description}
                </p>

                <div className="mt-auto pt-7">
                  <span className="mb-3 block h-px w-full bg-white/10" />
                  <span className="mb-2 block text-[11px] font-medium text-(--color-accent)">
                    {step.outcomeLabel}
                  </span>
                  <span className="block text-xs leading-6 text-(--color-text-muted)">
                    {step.outcome}
                  </span>
                </div>
              </button>

              {index < steps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute -left-[17px] top-1/2 z-10 hidden -translate-y-1/2 text-xl text-(--color-accent)/65 xl:block"
                >
                  ←
                </span>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
