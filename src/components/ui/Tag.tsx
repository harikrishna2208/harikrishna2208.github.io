import { cn } from "../../lib/cn";

interface TagProps {
    children: string;
    tone?: "light" | "dark";
}

/** Small monospaced technology label. */
export const Tag = ({ children, tone = "light" }: TagProps) => (
    <span
        className={cn(
            "inline-block rounded border px-2 py-0.5 font-mono text-[11.5px] leading-5",
            tone === "light"
                ? "border-line bg-surface text-navy-800"
                : "border-white/20 bg-white/5 text-white/85",
        )}
    >
        {children}
    </span>
);
