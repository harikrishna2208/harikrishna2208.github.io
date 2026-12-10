import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MapPin } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { type CSSProperties, type RefObject, useEffect, useRef, useState } from "react";
import { experience } from "../../content";
import { cn } from "../../lib/cn";
import { easeOut } from "../../lib/motion";
import { Section } from "../ui/Section";
import { Tag } from "../ui/Tag";

gsap.registerPlugin(ScrollTrigger);

/** Matches the Tailwind `xl` breakpoint and the `.route-fill` rule in index.css. */
const HORIZONTAL_QUERY = "(min-width: 80rem)";
const VERTICAL_QUERY = "(max-width: 79.99rem)";

/**
 * Drives the route animation. A ScrollTrigger maps scroll position to a 0..1 progress value, written
 * to the `--progress` CSS variable (CSS scales the line horizontally or vertically). The same value
 * decides how many stops have been reached, so line and stops always agree.
 *
 * gsap.matchMedia gives each layout its own trigger range and reverts everything on resize / unmount.
 */
const useRouteProgress = (listRef: RefObject<HTMLOListElement | null>, count: number, reduce: boolean) => {
    const [reached, setReached] = useState(reduce ? count : 0);

    useEffect(() => {
        const list = listRef.current;
        if (!list) return;

        if (reduce) {
            list.style.setProperty("--progress", "1");
            setReached(count);
            return;
        }

        const stops = Array.from(list.querySelectorAll<HTMLElement>("[data-stop]"));
        const report = (progress: number, next: number) => {
            list.style.setProperty("--progress", progress.toFixed(4));
            setReached((previous) => (previous === next ? previous : next));
        };

        const media = gsap.matchMedia();

        // Horizontal route: finishes once the whole row is comfortably on screen.
        media.add(HORIZONTAL_QUERY, () => {
            ScrollTrigger.create({
                trigger: list,
                start: "top 85%",
                end: "top 30%",
                scrub: 0.4,
                onUpdate: ({ progress }) => {
                    // Stop i sits at the left edge of column i, i.e. at i / count along the line.
                    report(progress, stops.filter((_, index) => progress >= index / count + 0.03).length);
                },
            });
        });

        // Vertical route: a stop is reached when it crosses a reading line in the viewport.
        media.add(VERTICAL_QUERY, () => {
            ScrollTrigger.create({
                trigger: list,
                start: "top 75%",
                end: "bottom 55%",
                scrub: 0.4,
                onUpdate: ({ progress }) => {
                    const line = window.innerHeight * 0.72;
                    report(progress, stops.filter((stop) => stop.getBoundingClientRect().top < line).length);
                },
            });
        });

        return () => media.revert();
    }, [listRef, count, reduce]);

    return reached;
};

export const CareerJourney = () => {
    const listRef = useRef<HTMLOListElement>(null);
    const reduce = useReducedMotion() ?? false;
    const reached = useRouteProgress(listRef, experience.length, reduce);

    return (
        <Section
            id="journey"
            eyebrow="03 / Career journey"
            title="From first backend app to platform ownership"
            intro="Five stops over five years. Follow the route to see where each skill was built."
            tone="tint"
            containerClassName="xl:max-w-[88rem]"
        >
            <ol
                ref={listRef}
                className="relative grid gap-12 xl:grid-cols-[repeat(var(--stops),minmax(0,1fr))] xl:gap-5"
                style={{ "--progress": 0, "--stops": experience.length } as CSSProperties}
            >
                {/* Route track + animated fill. Vertical below xl, horizontal from xl up. */}
                <span
                    aria-hidden="true"
                    className="absolute bottom-0 left-5 top-5 w-px bg-line-strong xl:bottom-auto xl:left-5 xl:right-0 xl:top-5 xl:h-px xl:w-auto xl:bg-gradient-to-r xl:from-line-strong xl:via-line-strong xl:to-transparent"
                />
                <span
                    aria-hidden="true"
                    className="route-fill absolute bottom-0 left-5 top-5 w-px bg-accent xl:bottom-auto xl:left-5 xl:right-0 xl:top-[19px] xl:h-0.5 xl:w-auto"
                />

                {experience.map((stop, index) => {
                    const isReached = index < reached;
                    return (
                        <li
                            key={stop.id}
                            data-stop
                            data-reached={isReached}
                            className="relative pl-14 xl:pl-0 xl:pt-16"
                        >
                            {/* Stop marker */}
                            <span
                                className="absolute left-0 top-0 grid size-10 place-items-center"
                                aria-hidden="true"
                            >
                                {stop.current && isReached ? (
                                    <span className="absolute size-5 animate-pulse-ring rounded-full bg-accent/40 motion-reduce:hidden" />
                                ) : null}
                                <motion.span
                                    className={cn(
                                        "relative grid size-5 place-items-center rounded-full border-2 bg-white transition-colors duration-500",
                                        isReached ? "border-accent" : "border-line-strong",
                                    )}
                                    animate={{ scale: isReached ? 1 : 0.85 }}
                                    transition={{ duration: 0.4, ease: easeOut }}
                                >
                                    <span
                                        className={cn(
                                            "size-2 rounded-full transition-colors duration-500",
                                            isReached
                                                ? stop.current
                                                    ? "bg-accent"
                                                    : "bg-navy-900"
                                                : "bg-transparent",
                                        )}
                                    />
                                </motion.span>
                            </span>

                            <motion.article
                                aria-labelledby={`${stop.id}-role`}
                                className="group h-full rounded-lg border border-line bg-white p-5 shadow-card transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-navy-700 hover:shadow-lift focus-within:border-navy-700"
                                initial={false}
                                animate={
                                    reduce
                                        ? undefined
                                        : { opacity: isReached ? 1 : 0.22, y: isReached ? 0 : 14 }
                                }
                                transition={{ duration: 0.6, ease: easeOut }}
                            >
                                <p className="flex items-center gap-2 font-mono text-xs text-accent">
                                    {stop.period}
                                    {stop.current ? (
                                        <span className="rounded-full bg-accent-soft px-2 py-px text-[10px] uppercase tracking-wider text-navy-800">
                                            Current
                                        </span>
                                    ) : null}
                                </p>
                                <h3
                                    id={`${stop.id}-role`}
                                    className="mt-2 font-serif text-xl font-semibold text-navy-900"
                                >
                                    {stop.role}
                                </h3>
                                <p className="text-sm font-medium text-ink">{stop.company}</p>
                                {stop.organisation ? (
                                    <p className="mt-1 inline-flex w-fit flex-wrap items-center gap-x-1 rounded-md bg-accent-soft px-2 py-0.5 text-[11px] leading-snug text-navy-800">
                                        {stop.relation ? <span>{stop.relation}</span> : null}
                                        <span className="font-semibold">{stop.organisation}</span>
                                    </p>
                                ) : null}
                                <p className="mt-1 flex items-center gap-1 text-xs text-muted">
                                    <MapPin size={12} aria-hidden="true" />
                                    {stop.location}
                                </p>

                                <ul className="mt-4 space-y-3 border-t border-line pt-4 text-[13.5px] leading-relaxed text-muted">
                                    {stop.contributions.map((item) => (
                                        <li
                                            key={item}
                                            className="relative pl-4 before:absolute before:left-0 before:top-[0.7em] before:h-px before:w-2 before:bg-accent"
                                        >
                                            {item}
                                        </li>
                                    ))}
                                </ul>

                                <ul
                                    className="mt-4 flex flex-wrap gap-1.5"
                                    aria-label={`Technologies at ${stop.company}`}
                                >
                                    {stop.stack.map((tech) => (
                                        <li key={tech}>
                                            <Tag>{tech}</Tag>
                                        </li>
                                    ))}
                                </ul>
                            </motion.article>
                        </li>
                    );
                })}
            </ol>
        </Section>
    );
};
