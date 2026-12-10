import { ChevronDown, ExternalLink, Lock } from "lucide-react";
import { motion } from "motion/react";
import { useId, useState } from "react";
import type { Project } from "../../content";
import { cn } from "../../lib/cn";
import { FlowDiagram } from "../diagrams/FlowDiagram";
import { Tag } from "../ui/Tag";

interface ProjectCardProps {
    project: Project;
    index: number;
    defaultOpen?: boolean;
}

const Label = ({ children }: { children: string }) => (
    <h4 className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-accent">{children}</h4>
);

/**
 * Case-study card. The full study is always in the DOM (crawlable); the disclosure only collapses it
 * visually via a grid-rows transition, which needs no JavaScript animation.
 */
export const ProjectCard = ({ project, index, defaultOpen = false }: ProjectCardProps) => {
    const [open, setOpen] = useState(defaultOpen);
    const panelId = useId();

    return (
        <motion.article
            aria-labelledby={`${project.id}-title`}
            className={cn(
                "overflow-hidden rounded-lg border bg-white shadow-card transition-[border-color,box-shadow] duration-300 hover:shadow-lift",
                open ? "border-navy-700" : "border-line hover:border-line-strong",
            )}
        >
            <div className="grid gap-6 p-6 sm:p-8 lg:grid-cols-[auto_1fr_auto] lg:items-start lg:gap-8">
                <span
                    aria-hidden="true"
                    className="font-serif text-5xl font-semibold leading-none text-line-strong"
                >
                    {String(index + 1).padStart(2, "0")}
                </span>

                <div>
                    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono text-xs text-accent">
                        {project.kind}
                        {project.confidential ? (
                            <span className="inline-flex items-center gap-1 text-muted">
                                <Lock size={11} aria-hidden="true" />
                                Employer work, described at a high level
                            </span>
                        ) : null}
                    </p>
                    <h3 id={`${project.id}-title`} className="mt-2 text-2xl font-semibold text-navy-900">
                        {project.name}
                    </h3>
                    <p className="mt-2 max-w-2xl text-muted">{project.summary}</p>
                    <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies used">
                        {project.stack.map((tech) => (
                            <li key={tech}>
                                <Tag>{tech}</Tag>
                            </li>
                        ))}
                    </ul>
                </div>

                <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={panelId}
                    onClick={() => setOpen((value) => !value)}
                    className="group inline-flex items-center gap-2 self-start rounded-md border border-line-strong px-4 py-2.5 text-sm font-medium text-navy-900 transition-colors duration-200 hover:border-navy-900 hover:bg-navy-900 hover:text-white"
                >
                    {open ? "Hide case study" : "Read case study"}
                    <ChevronDown
                        size={16}
                        aria-hidden="true"
                        className={cn("transition-transform duration-300", open && "rotate-180")}
                    />
                </button>
            </div>

            <div
                id={panelId}
                className={cn(
                    "grid transition-[grid-template-rows] duration-500 ease-out motion-reduce:transition-none",
                    open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
                )}
            >
                <div className="overflow-hidden" inert={!open}>
                    <div className="grid gap-10 border-t border-line bg-surface/60 p-6 sm:p-8 lg:grid-cols-2 lg:gap-12">
                        <div className="space-y-7">
                            <section>
                                <Label>Problem</Label>
                                <p className="mt-2 text-[15px] text-ink">{project.problem}</p>
                            </section>
                            <section>
                                <Label>Technical approach</Label>
                                <ul className="mt-2 space-y-2 text-[15px] text-muted">
                                    {project.approach.map((step) => (
                                        <li
                                            key={step}
                                            className="relative pl-5 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-3 before:bg-accent"
                                        >
                                            {step}
                                        </li>
                                    ))}
                                </ul>
                            </section>
                            <section>
                                <Label>My contribution</Label>
                                <p className="mt-2 text-[15px] text-ink">{project.contribution}</p>
                            </section>
                        </div>

                        <div className="space-y-7">
                            <FlowDiagram diagram={project.diagram} title={project.name} />
                            <section>
                                <Label>Design decisions</Label>
                                <dl className="mt-3 space-y-4">
                                    {project.decisions.map((decision) => (
                                        <div key={decision.title}>
                                            <dt className="text-sm font-semibold text-navy-900">
                                                {decision.title}
                                            </dt>
                                            <dd className="text-sm text-muted">{decision.detail}</dd>
                                        </div>
                                    ))}
                                </dl>
                            </section>
                            {project.results.length > 0 ? (
                                <section>
                                    <Label>Results</Label>
                                    <ul className="mt-2 space-y-1.5 text-[15px] text-ink">
                                        {project.results.map((result) => (
                                            <li
                                                key={result}
                                                className="relative pl-5 before:absolute before:left-0 before:top-[0.75em] before:h-px before:w-3 before:bg-navy-900"
                                            >
                                                {result}
                                            </li>
                                        ))}
                                    </ul>
                                </section>
                            ) : null}
                            {project.links.length > 0 ? (
                                <ul className="flex flex-wrap gap-3">
                                    {project.links.map((link) => (
                                        <li key={link.href}>
                                            <a
                                                href={link.href}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent underline-offset-4 hover:underline"
                                            >
                                                {link.label}
                                                <ExternalLink size={14} aria-hidden="true" />
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            ) : null}
                        </div>
                    </div>
                </div>
            </div>
        </motion.article>
    );
};
