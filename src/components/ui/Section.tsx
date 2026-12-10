import type { ReactNode } from "react";
import { cn } from "../../lib/cn";
import { Reveal } from "./Reveal";

interface SectionProps {
    id: string;
    eyebrow: string;
    title: string;
    intro?: string;
    children: ReactNode;
    tone?: "light" | "tint" | "dark";
    className?: string;
    containerClassName?: string;
}

const tones: Record<NonNullable<SectionProps["tone"]>, string> = {
    light: "bg-paper text-ink",
    tint: "bg-surface text-ink border-y border-line",
    dark: "bg-navy-900 text-white",
};

/** Standard page section: semantic landmark, labelled by its own heading, with a consistent header. */
export const Section = ({
    id,
    eyebrow,
    title,
    intro,
    children,
    tone = "light",
    className,
    containerClassName,
}: SectionProps) => {
    const dark = tone === "dark";
    return (
        <section
            id={id}
            aria-labelledby={`${id}-title`}
            className={cn("relative scroll-mt-16 py-20 sm:py-28", tones[tone], className)}
        >
            <div className={cn("mx-auto w-full max-w-7xl px-5 sm:px-8", containerClassName)}>
                <Reveal className="mb-12 max-w-2xl sm:mb-16">
                    <p
                        className={cn(
                            "font-mono text-xs uppercase tracking-[0.18em]",
                            dark ? "text-signal" : "text-accent",
                        )}
                    >
                        {eyebrow}
                    </p>
                    <h2 id={`${id}-title`} className="mt-3 text-3xl font-semibold sm:text-4xl">
                        {title}
                    </h2>
                    {intro ? (
                        <p className={cn("mt-4 text-base sm:text-lg", dark ? "text-white/75" : "text-muted")}>
                            {intro}
                        </p>
                    ) : null}
                </Reveal>
                {children}
            </div>
        </section>
    );
};
