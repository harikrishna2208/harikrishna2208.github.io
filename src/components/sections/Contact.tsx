import { Download } from "lucide-react";
import { profile } from "../../content";
import { assetUrl } from "../../lib/url";
import { ButtonLink } from "../ui/ButtonLink";
import { SocialIcon } from "../ui/Icons";
import { Reveal } from "../ui/Reveal";
import { Section } from "../ui/Section";

export const Contact = () => {
    const email = profile.links.find((link) => link.id === "email");
    const others = profile.links.filter((link) => link.id !== "email");

    return (
        <Section
            id="contact"
            eyebrow="06 / Contact"
            title="Let's talk about backend engineering"
            intro="For roles, collaborations or questions about anything on this page, email is the quickest way to reach me."
        >
            <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] lg:items-end">
                <Reveal>
                    {email ? (
                        <a
                            href={email.href}
                            className="group block rounded-lg border border-line bg-surface p-7 transition-[border-color,box-shadow] duration-300 hover:border-navy-700 hover:shadow-lift sm:p-9"
                        >
                            <span className="font-mono text-xs uppercase tracking-[0.16em] text-accent">
                                Email
                            </span>
                            <span className="mt-3 block break-all font-serif text-2xl font-semibold text-navy-900 sm:text-4xl">
                                {email.display}
                            </span>
                            <span className="mt-4 inline-block text-sm text-muted transition-colors group-hover:text-navy-900">
                                Opens your email app &rarr;
                            </span>
                        </a>
                    ) : null}
                </Reveal>

                <Reveal delay={0.1} className="space-y-3">
                    {others.map((link) => (
                        <ButtonLink
                            key={link.id}
                            href={link.href}
                            variant="secondary"
                            className="w-full justify-start"
                            icon={<SocialIcon id={link.id} className="size-4" />}
                        >
                            {link.label}
                            <span className="ml-auto hidden truncate font-mono text-xs text-muted sm:inline">
                                {link.display}
                            </span>
                        </ButtonLink>
                    ))}
                    <ButtonLink
                        href={assetUrl(profile.resume.href)}
                        download={profile.resume.fileName}
                        className="w-full justify-start"
                        icon={<Download size={16} aria-hidden="true" />}
                    >
                        {profile.resume.label}
                        <span className="ml-auto font-mono text-xs text-white/70">PDF</span>
                    </ButtonLink>
                    <p className="pt-2 text-sm text-muted">Based in {profile.location}.</p>
                </Reveal>
            </div>
        </Section>
    );
};
