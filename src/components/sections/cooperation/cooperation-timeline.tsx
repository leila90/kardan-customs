export type CooperationStep = {
    number: string;
    title: string;
    outcomeLabel: string;
    outcome: string;
};

export default function CooperationTimeline({steps}: {steps: CooperationStep[]}) {
    return (
        <ol className="cooperation-timeline mt-9 lg:mt-14">
            {steps.map((step) => (
                <li key={step.number} className="cooperation-step motion-part">
                    <span className="cooperation-marker" aria-hidden="true">{step.number}</span>
                    <div className="cooperation-step-copy">
                        <h3 className="text-xl font-bold text-foreground lg:text-2xl">{step.title}</h3>
                        <p className="mt-4 font-semibold text-gold">{step.outcomeLabel}</p>
                        <p className="mt-2 leading-relaxed text-secondary-text">{step.outcome}</p>
                    </div>
                </li>
            ))}
        </ol>
    );
}
