import { useSyncExternalStore } from "react";

/** Subscribes to a CSS media query without effect-driven state. Server snapshot is `false`. */
export const useMediaQuery = (query: string): boolean => {
    const subscribe = (onChange: () => void): (() => void) => {
        const list = window.matchMedia(query);
        list.addEventListener("change", onChange);
        return () => list.removeEventListener("change", onChange);
    };
    return useSyncExternalStore(
        subscribe,
        () => window.matchMedia(query).matches,
        () => false,
    );
};
