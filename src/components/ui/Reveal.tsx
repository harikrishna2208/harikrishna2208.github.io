import { motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { fadeUp } from "../../lib/motion";

interface RevealProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    as?: "div" | "li" | "article" | "p";
}

/** Fades content up once as it enters the viewport. Renders statically under reduced motion. */
export const Reveal = ({ children, className, delay = 0, as = "div" }: RevealProps) => {
    const reduce = useReducedMotion();
    const Component = motion[as];

    if (reduce) {
        const Static = as;
        return <Static className={className}>{children}</Static>;
    }

    return (
        <Component
            className={className}
            variants={fadeUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, margin: "0px 0px -12% 0px" }}
            transition={{ delay }}
        >
            {children}
        </Component>
    );
};
