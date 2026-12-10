import { Braces, Cloud, Database, FlaskConical, type LucideIcon, Network } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { skillGroups } from "../../content";
import { fadeUp, stagger } from "../../lib/motion";
import { Section } from "../ui/Section";

const groupIcons: Record<string, LucideIcon> = {
    languages: Braces,
    architecture: Network,
    data: Database,
    cloud: Cloud,
    quality: FlaskConical,
};

export const Skills = () => {
    const reduce = useReducedMotion();
    return (
        <Section
            id="skills"
            eyebrow="02 / Technical skills"
            title="The toolkit behind the systems"
            intro="Grouped by the job each technology does. Everything here is something I have used in production work or projects."
        >
            <motion.ul
                className="grid gap-px overflow-hidden rounded-lg border border-line bg-line shadow-card sm:grid-cols-2 lg:grid-cols-3"
                variants={stagger(0, 0.07)}
                initial={reduce ? false : "hidden"}
                whileInView="show"
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
            >
                {skillGroups.map((group, index) => {
                    const Icon = groupIcons[group.id] ?? Braces;
                    return (
                        <motion.li
                            key={group.id}
                            variants={fadeUp}
                            className={`group bg-white p-6 transition-colors duration-300 hover:bg-surface ${index === 4 ? "sm:col-span-2 lg:col-span-1" : ""}`}
                        >
                            <div className="flex items-center gap-3">
                                <span className="grid size-9 place-items-center rounded-md border border-line bg-surface text-navy-800 transition-colors duration-300 group-hover:border-navy-900 group-hover:bg-navy-900 group-hover:text-white">
                                    <Icon size={18} aria-hidden="true" />
                                </span>
                                <h3 className="font-sans text-base font-semibold text-navy-900">
                                    {group.title}
                                </h3>
                            </div>
                            <p className="mt-3 text-sm text-muted">{group.blurb}</p>
                            <ul className="mt-5 space-y-2">
                                {group.skills.map((skill) => (
                                    <li
                                        key={skill.name}
                                        className="flex items-baseline gap-3 text-sm text-ink"
                                    >
                                        <span
                                            aria-hidden="true"
                                            className="h-px w-3 shrink-0 translate-y-[-3px] bg-accent"
                                        />
                                        <span>
                                            {skill.name}
                                            {skill.note ? (
                                                <span className="ml-2 font-mono text-[11px] text-muted">
                                                    {skill.note}
                                                </span>
                                            ) : null}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        </motion.li>
                    );
                })}
            </motion.ul>
        </Section>
    );
};
