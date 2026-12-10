import type { AnchorHTMLAttributes, ReactNode } from "react";
import { cn } from "../../lib/cn";

type Variant = "primary" | "secondary" | "inverse" | "ghost";

interface ButtonLinkProps extends Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "className"> {
    variant?: Variant;
    icon?: ReactNode;
    className?: string;
}

const variants: Record<Variant, string> = {
    primary: "bg-navy-900 text-white hover:bg-navy-700 border border-navy-900 hover:border-navy-700",
    secondary: "bg-paper text-navy-900 border border-line-strong hover:border-navy-900 hover:bg-surface",
    inverse: "bg-white text-navy-900 border border-white hover:bg-accent-soft hover:border-accent-soft",
    ghost: "text-white border border-white/30 hover:border-white hover:bg-white/10",
};

/** Anchor styled as a button. External http(s) links open safely in a new tab. */
export const ButtonLink = ({
    variant = "primary",
    icon,
    className,
    children,
    href = "",
    ...rest
}: ButtonLinkProps) => {
    const external = /^https?:\/\//.test(href);
    return (
        <a
            href={href}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={cn(
                "group inline-flex items-center justify-center gap-2 rounded-md px-5 py-3 text-sm font-medium transition-colors duration-200",
                variants[variant],
                className,
            )}
            {...rest}
        >
            {icon ? (
                <span className="transition-transform duration-200 group-hover:-translate-y-px">{icon}</span>
            ) : null}
            {children}
        </a>
    );
};
