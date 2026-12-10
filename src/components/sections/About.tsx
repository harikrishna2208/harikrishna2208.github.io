import { Award as AwardIcon, GraduationCap } from "lucide-react";
import { awards, education, summary } from "../../content";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

export const About = () => (
    <Section
        id="about"
        eyebrow="01 / Professional summary"
        title="Owning services from API contract to production"
        tone="tint"
    >
        <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
            <div className="space-y-5 text-base text-muted sm:text-lg">
                {summary.paragraphs.map((paragraph, index) => (
                    <Reveal
                        key={paragraph}
                        as="p"
                        delay={index * 0.08}
                        className={index === 0 ? "text-navy-900" : undefined}
                    >
                        {paragraph}
                    </Reveal>
                ))}
            </div>

            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line shadow-card">
                {summary.metrics.map((metric, index) => (
                    <Reveal
                        key={metric.label}
                        delay={index * 0.06}
                        className="flex flex-col bg-white p-5 sm:p-6"
                    >
                        <dt className="order-2 mt-2 text-sm text-muted">{metric.label}</dt>
                        <dd className="order-1 font-serif text-4xl font-semibold text-navy-900 sm:text-5xl">
                            {metric.value}
                        </dd>
                    </Reveal>
                ))}
            </dl>
        </div>

        <div className="mt-14 grid gap-6 border-t border-line pt-10 md:grid-cols-2">
            <Reveal className="flex gap-4">
                <GraduationCap className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                    <h3 className="font-sans text-base font-semibold text-navy-900">Education</h3>
                    <p className="mt-1 text-sm text-ink">
                        {education.degree}, {education.institution}
                    </p>
                    <p className="font-mono text-xs text-muted">
                        {education.period} &middot; {education.location} &middot; {education.score}
                    </p>
                </div>
            </Reveal>
            <Reveal delay={0.08} className="flex gap-4">
                <AwardIcon className="mt-1 size-5 shrink-0 text-accent" aria-hidden="true" />
                <div>
                    <h3 className="font-sans text-base font-semibold text-navy-900">Recognition</h3>
                    <ul className="mt-1 space-y-2 text-sm">
                        {awards.map((award) => (
                            <li key={award.issuer}>
                                <span className="text-ink">
                                    {award.title}, {award.issuer}
                                </span>
                                <span className="block text-muted">{award.reason}</span>
                            </li>
                        ))}
                    </ul>
                </div>
            </Reveal>
        </div>
    </Section>
);
