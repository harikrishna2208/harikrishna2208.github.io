import { ArrowDown, Download } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import { profile } from "../../content";
import { easeOut } from "../../lib/motion";
import { assetUrl } from "../../lib/url";
import { HeroTopology } from "../diagrams/HeroTopology";
import { ButtonLink } from "../ui/ButtonLink";
import { SocialIcon } from "../ui/Icons";

const headlineWords = profile.name.split(" ");

export const Hero = () => {
    const reduce = useReducedMotion();
    const enter = (delay: number) =>
        reduce
            ? {}
            : {
                  initial: { opacity: 0, y: 22 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.7, delay, ease: easeOut },
              };

    return (
        <section
            id="top"
            aria-labelledby="hero-title"
            className="relative overflow-hidden bg-paper pb-20 pt-32 sm:pb-28 sm:pt-40"
        >
            <div aria-hidden="true" className="bg-grid pointer-events-none absolute inset-0" />
            <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-40 top-0 h-[34rem] w-[34rem] rounded-full bg-accent-soft/60 blur-3xl"
            />

            <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.1fr_1fr]">
                <div>
                    <motion.p
                        {...enter(0)}
                        className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3 py-1 font-mono text-xs text-navy-800"
                    >
                        <span aria-hidden="true" className="size-1.5 rounded-full bg-accent" />
                        {profile.title} &middot; {profile.location}
                    </motion.p>

                    <h1
                        id="hero-title"
                        className="mt-6 text-5xl font-semibold text-navy-900 sm:text-6xl lg:text-7xl"
                    >
                        {headlineWords.map((word, index) => (
                            <motion.span
                                key={word}
                                className="mr-[0.25em] inline-block"
                                {...enter(0.08 + index * 0.1)}
                            >
                                {word}
                            </motion.span>
                        ))}
                    </h1>

                    <motion.p
                        {...enter(0.3)}
                        className="mt-6 max-w-xl font-serif text-xl text-navy-800 sm:text-2xl"
                    >
                        {profile.headline}
                    </motion.p>
                    <motion.p {...enter(0.4)} className="mt-5 max-w-xl text-base text-muted sm:text-lg">
                        {profile.intro}
                    </motion.p>

                    <motion.ul
                        {...enter(0.5)}
                        className="mt-7 flex max-w-xl flex-wrap gap-x-5 gap-y-2 text-sm text-navy-800"
                        aria-label="Core strengths"
                    >
                        {profile.strengths.map((strength) => (
                            <li key={strength} className="flex items-center gap-2">
                                <span aria-hidden="true" className="h-px w-4 bg-accent" />
                                {strength}
                            </li>
                        ))}
                    </motion.ul>

                    <motion.div {...enter(0.6)} className="mt-9 flex flex-wrap items-center gap-3">
                        <ButtonLink
                            href={assetUrl(profile.resume.href)}
                            download={profile.resume.fileName}
                            icon={<Download size={16} aria-hidden="true" />}
                        >
                            {profile.resume.label}
                        </ButtonLink>
                        {profile.links.map((link) => (
                            <ButtonLink
                                key={link.id}
                                href={link.href}
                                variant="secondary"
                                aria-label={`${link.label}: ${link.display}`}
                                icon={<SocialIcon id={link.id} className="size-4" />}
                            >
                                {link.label}
                            </ButtonLink>
                        ))}
                    </motion.div>
                </div>

                <motion.div
                    {...(reduce
                        ? {}
                        : {
                              initial: { opacity: 0, scale: 0.97 },
                              animate: { opacity: 1, scale: 1 },
                              transition: { duration: 0.8, delay: 0.2, ease: easeOut },
                          })}
                    className="rounded-lg border border-line bg-white/80 p-5 shadow-card sm:p-7"
                >
                    <p className="mb-4 flex items-center justify-between font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                        <span>Typical service topology</span>
                        <span className="text-accent">multi-tenant</span>
                    </p>
                    <HeroTopology />
                </motion.div>
            </div>

            <a
                href="#about"
                className="relative mx-auto mt-14 hidden w-fit items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-muted transition-colors hover:text-navy-900 sm:flex"
            >
                Scroll
                <ArrowDown size={14} aria-hidden="true" />
            </a>
        </section>
    );
};
