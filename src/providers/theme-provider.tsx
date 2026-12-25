"use client";

import {useEffect, useSyncExternalStore} from "react";

type Theme = "light" | "dark";

// Keep this function self-contained. It also runs as the first-paint script.
function applyTheme(preference?: Theme) {
    let saved: string | null | undefined = preference;
    if (!saved) {
        try {
            saved = window.localStorage.getItem("theme");
        } catch {
            // The browser can restrict access to storage.
        }
    }

    const dark = saved === "dark" ||
        (saved !== "light" && window.matchMedia("(prefers-color-scheme: dark)").matches);
    const root = document.documentElement;
    root.classList.toggle("dark", dark);
    root.classList.toggle("light", !dark);
    root.style.colorScheme = dark ? "dark" : "light";
}

const bootstrap = "(" + applyTheme.toString() + ")()";
const noSubscription = () => () => {};
const clientSnapshot = () => true;
const serverSnapshot = () => false;

function ThemeBootstrap({nonce}: {nonce?: string}) {
    const onClient = useSyncExternalStore(noSubscription, clientSnapshot, serverSnapshot);
    // Hydrate the server's script on a full load, but never mount one during a client navigation.
    if (onClient) return null;
    return <script nonce={nonce} suppressHydrationWarning dangerouslySetInnerHTML={{__html: bootstrap}} />;
}

export function ThemeProvider({children, nonce}: {children: React.ReactNode; nonce?: string}) {
    useEffect(() => {
        const media = window.matchMedia("(prefers-color-scheme: dark)");
        const syncTheme = () => applyTheme();
        const syncStorage = (event: StorageEvent) => {
            if (event.key === "theme" || event.key === null) syncTheme();
        };
        syncTheme();
        media.addEventListener("change", syncTheme);
        window.addEventListener("storage", syncStorage);
        return () => {
            media.removeEventListener("change", syncTheme);
            window.removeEventListener("storage", syncStorage);
        };
    }, []);

    return (
        <>
            <ThemeBootstrap nonce={nonce} />
            {children}
        </>
    );
}

function subscribeToTheme(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, {attributes: true, attributeFilter: ["class"]});
    return () => observer.disconnect();
}

export function useResolvedTheme() {
    return useSyncExternalStore(
        subscribeToTheme,
        () => document.documentElement.classList.contains("dark") ? "dark" : "light",
        () => undefined,
    );
}

export function setTheme(theme: Theme) {
    try {
        window.localStorage.setItem("theme", theme);
    } catch {
        // The current page can still change its appearance.
    }
    const root = document.documentElement;
    root.classList.add("theme-changing");
    applyTheme(theme);
    // Resolve the new theme before re-enabling transitions.
    window.getComputedStyle(root).getPropertyValue("color");
    root.classList.remove("theme-changing");
}
