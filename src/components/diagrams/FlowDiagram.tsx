import { ArrowDown, ArrowRight } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { Fragment } from "react";
import type { Project } from "../../content";
import { easeOut } from "../../lib/motion";

interface FlowDiagramProps {
    diagram: Project["diagram"];
    title: string;
}

/**
 * Architecture sketch built from real HTML (an ordered list of stages), so the content stays
 * crawlable and readable by assistive tech. Stages flow left to right, or top to bottom on mobile.
 */
export const FlowDiagram = ({ diagram, title }: FlowDiagramProps) => {
    const reduce = useReducedMotion();
    return (
        <figure className="rounded-lg border border-line bg-surface p-4 sm:p-5">
            <ol
                className="flex flex-col items-stretch gap-2 md:flex-row md:items-start md:gap-1"
                aria-label={`${title} architecture`}
            >
                {diagram.stages.map((stage, stageIndex) => (
                    <Fragment key={stage.label}>
                        <motion.li
                            className="flex-1"
                            initial={reduce ? false : { opacity: 0, y: 8 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: stageIndex * 0.1, ease: easeOut }}
                        >
                            <p className="mb-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-muted">
                                {stage.label}
                            </p>
                            <ul className="space-y-1.5">
                                {stage.nodes.map((node) => (
                                    <li
                                        key={node}
                                        className="rounded border border-line-strong bg-white px-2.5 py-1.5 text-center font-mono text-[11.5px] leading-snug text-navy-800"
                                    >
                                        {node}
                                    </li>
                                ))}
                            </ul>
                        </motion.li>
                        {stageIndex < diagram.stages.length - 1 ? (
                            <li
                                aria-hidden="true"
                                className="grid place-items-center py-1 text-accent md:mt-7 md:px-0.5 md:py-0"
                            >
                                <ArrowDown size={16} className="md:hidden" />
                                <ArrowRight size={16} className="hidden md:block" />
                            </li>
                        ) : null}
                    </Fragment>
                ))}
            </ol>
            <figcaption className="mt-4 border-t border-line pt-3 text-xs text-muted">
                {diagram.caption}
            </figcaption>
        </figure>
    );
};
