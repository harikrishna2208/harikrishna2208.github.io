import { useEffect, useState } from "react";

/** Returns the id of the section currently crossing the reading line near the top of the viewport. */
export const useActiveSection = (ids: readonly string[]): string => {
    const [active, setActive] = useState<string>(ids[0] ?? "");

    useEffect(() => {
        const elements = ids
            .map((id) => document.getElementById(id))
            .filter((element): element is HTMLElement => element !== null);
        if (elements.length === 0) return;

        const observer = new IntersectionObserver(
            (entries) => {
                const visible = entries.filter((entry) => entry.isIntersecting);
                const top = visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
                if (top) setActive(top.target.id);
            },
            // A thin band slightly below the header: whichever section sits there is "active".
            { rootMargin: "-20% 0px -70% 0px", threshold: 0 },
        );
        for (const element of elements) observer.observe(element);
        return () => observer.disconnect();
    }, [ids]);

    return active;
};
