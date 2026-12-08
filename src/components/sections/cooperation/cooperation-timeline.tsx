"use client";

import {useState} from "react";
import CooperationStageIcon from "./cooperation-stage-icon";

export type CooperationStep = {
    number: string;
    title: string;
    outcomeLabel: string;
    outcome: string;
};

export default function CooperationTimeline({steps}: {steps: CooperationStep[]}) {
    const [reachedIndex, setReachedIndex] = useState(0);

    return (
        <ol className="cooperation-timeline mt-9 lg:mt-14">
            {steps.map((step, index) => (
                <li
                    key={step.number}
                    className="cooperation-step motion-part"
                    data-reached={index > 0 && reachedIndex === index}
                >
                    {index < steps.length - 1 && (
                        <span
                            className="cooperation-connector"
                            aria-hidden="true"
                            data-travel={reachedIndex === index ? "moving" : reachedIndex === index + 1 ? "arrived" : undefined}
                        >
                            <span
                                className="cooperation-trace"
                                onAnimationEnd={(event) => {
                                    if (event.animationName !== "cooperation-connector-flow") return;
                                    setReachedIndex((current) => current === index ? index + 1 : current);
                                }}
                            />
                        </span>
                    )}
                    <span
                        className="cooperation-marker ui-card bg-cream/5"
                        onAnimationEnd={(event) => {
                            if (index !== steps.length - 1 || event.animationName !== "cooperation-icon-light") return;
                            setReachedIndex((current) => current === index ? 0 : current);
                        }}
                    >
                        <CooperationStageIcon index={index} />
                    </span>
                    <div className="cooperation-step-copy">
                        <h3 className="text-xl font-bold text-foreground lg:text-2xl">{step.title}</h3>
                        <p className="cooperation-outcome-label mt-2 text-sm font-semibold">{step.outcomeLabel}</p>
                        <p className="mt-1 leading-relaxed text-secondary-text">{step.outcome}</p>
                    </div>
                </li>
            ))}
        </ol>
    );
}
