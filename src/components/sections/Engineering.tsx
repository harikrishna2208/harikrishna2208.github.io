import { Braces, Database, FileText, Gauge, Layers, type LucideIcon, Plug, ShieldCheck } from "lucide-react";
import { type KeyboardEvent, useRef, useState } from "react";
import { type KnowledgeTopic, knowledgeTopics } from "../../content";
import { cn } from "../../lib/cn";
import { Section } from "../ui/Section";

const icons: Record<KnowledgeTopic["icon"], LucideIcon> = {
    layers: Layers,
    plug: Plug,
    database: Database,
    shield: ShieldCheck,
    gauge: Gauge,
    file: FileText,
    braces: Braces,
};

/**
 * Accessible vertical tabs. Every panel stays in the DOM (hidden when inactive) so the full text is
 * crawlable; arrow keys, Home and End move between tabs.
 */
export const Engineering = () => {
    const [activeId, setActiveId] = useState<string>(knowledgeTopics[0]?.id ?? "");
    const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

    const move = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
        const last = knowledgeTopics.length - 1;
        const targets: Record<string, number> = {
            ArrowDown: index === last ? 0 : index + 1,
            ArrowRight: index === last ? 0 : index + 1,
            ArrowUp: index === 0 ? last : index - 1,
            ArrowLeft: index === 0 ? last : index - 1,
            Home: 0,
            End: last,
        };
        const next = targets[event.key];
        if (next === undefined) return;
        event.preventDefault();
        const topic = knowledgeTopics[next];
        if (topic) setActiveId(topic.id);
        tabRefs.current[next]?.focus();
    };

    return (
        <Section
            id="engineering"
            eyebrow="05 / Engineering knowledge"
            title="How I think about backend systems"
            intro="The reasoning behind the choices, each tied to work I have actually shipped."
            tone="dark"
            className="overflow-hidden"
        >
            <div aria-hidden="true" className="bg-grid-dark pointer-events-none absolute inset-0" />
            <div className="relative grid gap-8 lg:grid-cols-[minmax(0,19rem)_1fr] lg:gap-14">
                <div
                    role="tablist"
                    aria-label="Engineering topics"
                    aria-orientation="vertical"
                    className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0"
                >
                    {knowledgeTopics.map((topic, index) => {
                        const Icon = icons[topic.icon];
                        const selected = topic.id === activeId;
                        return (
                            <button
                                key={topic.id}
                                ref={(element) => {
                                    tabRefs.current[index] = element;
                                }}
                                type="button"
                                role="tab"
                                id={`tab-${topic.id}`}
                                aria-selected={selected}
                                aria-controls={`panel-${topic.id}`}
                                tabIndex={selected ? 0 : -1}
                                onClick={() => setActiveId(topic.id)}
                                onKeyDown={(event) => move(event, index)}
                                className={cn(
                                    "flex shrink-0 items-center gap-3 rounded-md border px-4 py-3 text-left text-sm transition-colors duration-200",
                                    selected
                                        ? "border-signal bg-white/10 text-white"
                                        : "border-white/10 text-white/70 hover:border-white/30 hover:text-white",
                                )}
                            >
                                <Icon
                                    size={18}
                                    aria-hidden="true"
                                    className={selected ? "text-signal" : ""}
                                />
                                <span className="whitespace-nowrap lg:whitespace-normal">{topic.title}</span>
                            </button>
                        );
                    })}
                </div>

                <div>
                    {knowledgeTopics.map((topic) => (
                        <div
                            key={topic.id}
                            role="tabpanel"
                            id={`panel-${topic.id}`}
                            aria-labelledby={`tab-${topic.id}`}
                            hidden={topic.id !== activeId}
                            // biome-ignore lint/a11y/noNoninteractiveTabindex: WAI-ARIA tabs pattern - a tabpanel without focusable children must itself be focusable
                            tabIndex={0}
                            className="animate-fade-in rounded-lg border border-white/15 bg-white/[0.04] p-6 sm:p-9"
                        >
                            <h3 className="text-2xl font-semibold sm:text-3xl">{topic.title}</h3>
                            <p className="mt-3 font-serif text-xl text-signal sm:text-2xl">{topic.claim}</p>
                            <ul className="mt-6 space-y-3 text-white/80">
                                {topic.reasoning.map((point) => (
                                    <li
                                        key={point}
                                        className="relative pl-6 before:absolute before:left-0 before:top-[0.8em] before:h-px before:w-4 before:bg-signal"
                                    >
                                        {point}
                                    </li>
                                ))}
                            </ul>
                            <p className="mt-8 border-t border-white/15 pt-5 text-sm text-white/70">
                                <span className="mr-2 font-mono text-[11px] uppercase tracking-[0.16em] text-signal">
                                    Applied in
                                </span>
                                {topic.evidence}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
    );
};
