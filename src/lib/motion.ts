import type { Transition, Variants } from "motion/react";

export const easeOut: Transition["ease"] = [0.22, 1, 0.36, 1];

/** Standard fade-up used by Reveal and staggered lists. */
export const fadeUp: Variants = {
    hidden: { opacity: 0, y: 18 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: easeOut } },
};

export const stagger = (delayChildren = 0, staggerChildren = 0.08): Variants => ({
    hidden: {},
    show: { transition: { delayChildren, staggerChildren } },
});
