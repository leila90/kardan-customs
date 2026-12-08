const conversation = (
    <>
        <path d="M29 14.5h1.5a4 4 0 0 1 4 4v6a4 4 0 0 1-4 4H29v4l-5.5-4H21a4 4 0 0 1-4-4v-1" />
        <path d="M10 8.5h15a4 4 0 0 1 4 4v7a4 4 0 0 1-4 4H14l-5.5 4v-4A4 4 0 0 1 6 19.7v-7.2a4 4 0 0 1 4-4Z" />
        <path d="M12 14.5h11m-11 4h7" pathLength={1} className="cooperation-icon-detail" />
    </>
);

const comparison = (
    <>
        <rect x="7" y="9.5" width="26" height="9" rx="2.5" />
        <rect x="7" y="21.5" width="26" height="9" rx="2.5" />
        <path d="M12 14h7m-7 12h7m6-12h3" />
        <path d="m24 26 1.8 1.8 3.2-3.6" pathLength={1} className="cooperation-icon-detail" />
    </>
);

const document = (
    <>
        <path d="M19.5 33H12a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h10l7 7v5" />
        <path d="M22 7v5a2 2 0 0 0 2 2h5m-15 4h8m-8 4h4.5" />
        <circle cx="27" cy="27.5" r="6" />
        <path d="m24.7 27.5 1.6 1.6 3-3.2" pathLength={1} className="cooperation-icon-detail" />
    </>
);

const handoff = (
    <>
        <path d="m4.5 20.5 5.3-9.2a1.2 1.2 0 0 1 1.6-.4l3.2 1.8a1.2 1.2 0 0 1 .4 1.6l-5.3 9.2a1.2 1.2 0 0 1-1.6.4l-3.2-1.8a1.2 1.2 0 0 1-.4-1.6Z" />
        <path d="m35.5 20.5-5.3-9.2a1.2 1.2 0 0 0-1.6-.4l-3.2 1.8a1.2 1.2 0 0 0-.4 1.6l5.3 9.2a1.2 1.2 0 0 0 1.6.4l3.2-1.8a1.2 1.2 0 0 0 .4-1.6Z" />
        <path d="m15 14.5 2.8-1a3 3 0 0 1 2.5.2m-9.5 8.8 6.8 7a2.1 2.1 0 0 0 3 .1l1-1m-.7-5.6 3.8 3.8a1.8 1.8 0 0 0 2.6-2.5l-5-5" />
        <path d="m19.1 26 2.5 2.6a1.8 1.8 0 0 0 2.6-2.5m5.1-3.7-2 2" />
        <path d="m25 14.5-2.3-.9a2.8 2.8 0 0 0-2.9.6l-4.1 3.9a1.8 1.8 0 0 0 2.4 2.7l2-1.6a1.6 1.6 0 0 1 2.2.1" pathLength={1} className="cooperation-icon-detail" />
    </>
);

const stages = [conversation, comparison, document, handoff];

export default function CooperationStageIcon({index}: {index: number}) {
    return (
        <svg
            aria-hidden="true"
            focusable="false"
            className="cooperation-stage-icon"
            viewBox="0 0 40 40"
            width={40}
            height={40}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.5}
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            {stages[index] ?? document}
        </svg>
    );
}
