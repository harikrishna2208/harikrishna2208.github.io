import { Menu, X } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import { profile, sections } from "../../content";
import { useActiveSection } from "../../hooks/useActiveSection";
import { cn } from "../../lib/cn";
import { assetUrl } from "../../lib/url";

const sectionIds = sections.map((section) => section.id);

export const Header = () => {
    const [open, setOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const active = useActiveSection(sectionIds);
    const reduce = useReducedMotion();

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 8);
        onScroll();
        window.addEventListener("scroll", onScroll, { passive: true });
        return () => window.removeEventListener("scroll", onScroll);
    }, []);

    // Escape closes the mobile menu; resizing to desktop closes it too.
    useEffect(() => {
        if (!open) return;
        const onKey = (event: KeyboardEvent) => event.key === "Escape" && setOpen(false);
        const onResize = () => window.innerWidth >= 768 && setOpen(false);
        window.addEventListener("keydown", onKey);
        window.addEventListener("resize", onResize);
        return () => {
            window.removeEventListener("keydown", onKey);
            window.removeEventListener("resize", onResize);
        };
    }, [open]);

    return (
        <header
            className={cn(
                "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-300",
                scrolled || open
                    ? "border-line bg-white/90 backdrop-blur"
                    : "border-transparent bg-transparent",
            )}
        >
            <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between px-5 sm:px-8">
                <a
                    href="#top"
                    className="flex items-center gap-2.5 font-serif text-lg font-semibold text-navy-900"
                    aria-label={`${profile.name}, back to top`}
                >
                    <span
                        aria-hidden="true"
                        className="grid size-8 place-items-center rounded-md bg-navy-900 text-sm text-white"
                    >
                        H
                    </span>
                    <span className="hidden sm:inline">{profile.name}</span>
                </a>

                <nav aria-label="Primary" className="hidden md:block">
                    <ul className="flex items-center gap-1">
                        {sections.map((section) => (
                            <li key={section.id}>
                                <a
                                    href={`#${section.id}`}
                                    aria-current={active === section.id ? "true" : undefined}
                                    className={cn(
                                        "relative rounded px-3 py-2 text-sm transition-colors duration-200",
                                        active === section.id
                                            ? "text-navy-900"
                                            : "text-muted hover:text-navy-900",
                                    )}
                                >
                                    {section.label}
                                    <span
                                        aria-hidden="true"
                                        className={cn(
                                            "absolute inset-x-3 -bottom-0.5 h-px origin-left bg-accent transition-transform duration-300",
                                            active === section.id ? "scale-x-100" : "scale-x-0",
                                        )}
                                    />
                                </a>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="flex items-center gap-3">
                    <a
                        href={assetUrl(profile.resume.href)}
                        download={profile.resume.fileName}
                        className="hidden rounded-md border border-navy-900 px-4 py-2 text-sm font-medium text-navy-900 transition-colors duration-200 hover:bg-navy-900 hover:text-white sm:inline-block"
                    >
                        Resume
                    </a>
                    <button
                        type="button"
                        className="grid size-10 place-items-center rounded-md border border-line text-navy-900 md:hidden"
                        aria-expanded={open}
                        aria-controls="mobile-menu"
                        aria-label={open ? "Close menu" : "Open menu"}
                        onClick={() => setOpen((value) => !value)}
                    >
                        {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
                    </button>
                </div>
            </div>

            <AnimatePresence>
                {open ? (
                    <motion.nav
                        id="mobile-menu"
                        aria-label="Mobile"
                        className="overflow-hidden border-t border-line bg-white md:hidden"
                        initial={reduce ? false : { height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={reduce ? { opacity: 0 } : { height: 0, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                    >
                        <ul className="mx-auto max-w-7xl px-5 py-3">
                            {sections.map((section) => (
                                <li key={section.id}>
                                    <a
                                        href={`#${section.id}`}
                                        onClick={() => setOpen(false)}
                                        aria-current={active === section.id ? "true" : undefined}
                                        className={cn(
                                            "flex items-center justify-between border-b border-line py-3.5 text-base",
                                            active === section.id
                                                ? "font-medium text-navy-900"
                                                : "text-muted",
                                        )}
                                    >
                                        {section.label}
                                        {active === section.id ? (
                                            <span
                                                aria-hidden="true"
                                                className="size-1.5 rounded-full bg-accent"
                                            />
                                        ) : null}
                                    </a>
                                </li>
                            ))}
                            <li className="py-4">
                                <a
                                    href={assetUrl(profile.resume.href)}
                                    download={profile.resume.fileName}
                                    className="block rounded-md bg-navy-900 py-3 text-center text-sm font-medium text-white"
                                >
                                    {profile.resume.label}
                                </a>
                            </li>
                        </ul>
                    </motion.nav>
                ) : null}
            </AnimatePresence>
        </header>
    );
};
