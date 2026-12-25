"use client";

import {setTheme, useResolvedTheme} from "@/providers/theme-provider";

export default function ThemeToggle() {
    const theme = useResolvedTheme();

    return (
        <button
            type="button"
            id="switch"
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            aria-label={theme}
            className="gold-control hidden md:flex items-center justify-center w-8 h-8 rounded-card border transition-all duration-200"
        >
            {theme === "dark" ? (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="5" />
                    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
                </svg>
            ) : (
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
            )}
        </button>
    );
}
