import {useId} from "react";

const artwork = {
    "trade-consulting": (accent: string) => (
        <>
            <path d="M8 9h22a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3H19l-7 6v-6H8a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3Z" />
            <path stroke={accent} d="M13 16h14m-14 5h9" />
            <path d="M32 29h5l5 4v-4h1a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2H32" />
        </>
    ),
    imports: (accent: string) => (
        <>
            <path d="M5 18h38l-5 15H12L5 18Zm7 15-3 6h30l-1-6M13 18v-7h9v7m2 0V7h9v11" />
            <path stroke={accent} d="M24 24v8m-4-4 4 4 4-4" />
            <path d="M7 42h34" />
        </>
    ),
    exports: (accent: string) => (
        <>
            <path d="M5 29h38l-6 10H15L5 29Zm8-5h22M17 24V14h10v10m2 0V9h8v15" />
            <path stroke={accent} d="M24 35V19m-4 4 4-4 4 4" />
            <path d="M10 42c3-2 5-2 8 0s5 2 8 0 5-2 8 0 5 2 8 0" />
        </>
    ),
    "order-transfers": (accent: string) => (
        <>
            <path d="M22 40H10a3 3 0 0 1-3-3V10a3 3 0 0 1 3-3h14l8 8v8M24 7v6a2 2 0 0 0 2 2h6M13 20h12m-12 6h9m-9 6h5" />
            <path stroke={accent} d="M26 29h15m-4-4 4 4-4 4m4 5H26m4-4-4 4 4 4" />
        </>
    ),
    suppliers: (accent: string) => (
        <>
            <path d="m24 5 8 4.5v9L24 23l-8-4.5v-9L24 5Zm-8 4.5 8 4.5 8-4.5M24 14v9M24 27v3m-12 4v-4h24v4" />
            <path stroke={accent} d="m12 33 6 3.5v5L12 45l-6-3.5v-5l6-3.5Zm-6 3.5 6 3.5 6-3.5M12 40v5m24-12 6 3.5v5L36 45l-6-3.5v-5l6-3.5Zm-6 3.5 6 3.5 6-3.5M36 40v5" />
        </>
    ),
    logistics: (accent: string) => (
        <>
            <path d="M14 25a12 12 0 1 1 22-4M13 17h24M25 5c-4 4-5.5 9.5-4 16M25 5c4 4 5.5 9.5 4 16M6 27h14m-17 5h14m-11 5h8" />
            <path stroke={accent} d="M21 37h-3V24h15v13h-6m6-10h6l5 6v4h-3m-8 0h2m4-10v6h5" />
            <circle cx="24" cy="37" r="3" />
            <circle cx="38" cy="37" r="3" />
        </>
    ),
    customs: (accent: string) => (
        <>
            <path d="m5 17 19-11 19 11H5Zm4 5h30M11 22v18m6-18v4m14-4v4m6-4v18M6 40h36" />
            <circle cx="24" cy="12" r="1.25" fill="currentColor" stroke="none" />
            <path stroke={accent} d="m24 26 7 4v7l-7 4-7-4v-7l7-4Zm-7 4 7 4 7-4m-7 4v7" />
        </>
    ),
    compliance: (accent: string) => (
        <>
            <path d="M24 5c5 4 10 5 16 6v12c0 8-6.5 15-16 20-9.5-5-16-12-16-20V11c6-1 11-2 16-6Z" />
            <path stroke={accent} d="M24 14v16m-6 0h12m-17-12h22m-19 0-3.5 7h7L16 18Zm16 0-3.5 7h7L32 18Z" />
            <path d="m20.5 35 2.5 2.5 4.5-4.5" />
        </>
    ),
    consulting: (accent: string) => (
        <>
            <path d="M8 9h32a3 3 0 0 1 3 3v18a3 3 0 0 1-3 3H25l-8 7v-7H8a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3Z" />
            <path d="M13 16v11h23" />
            <path stroke={accent} d="m17 23 6-5 5 3 8-7m-5 0h5v5" />
            <circle cx="17" cy="23" r="1" fill="currentColor" stroke="none" />
        </>
    ),
};

export type SolutionIconName = keyof typeof artwork;

export default function SolutionIcon({name}: {name: SolutionIconName}) {
    const gold = useId();

    return (
        <svg
            aria-hidden="true"
            focusable="false"
            viewBox="0 0 48 48"
            width={45}
            height={45}
            fill="none"
            stroke="currentColor"
            strokeWidth={1.35}
            strokeLinecap="round"
            strokeLinejoin="round"
            className="text-cream"
        >
            <defs>
                <linearGradient id={gold} x2="0.8" y2="1">
                    <stop stopColor="var(--color-gold-light)" />
                    <stop offset="0.65" stopColor="var(--color-accent)" />
                    <stop offset="1" stopColor="var(--color-gold-highlight)" />
                </linearGradient>
            </defs>
            {artwork[name](`url(#${gold})`)}
        </svg>
    );
}
