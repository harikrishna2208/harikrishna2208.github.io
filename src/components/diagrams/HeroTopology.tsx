import { motion, useReducedMotion } from "motion/react";

/**
 * Decorative service-topology sketch for the hero. It carries no professional claims, so it is hidden
 * from assistive tech; the same information lives in normal HTML text elsewhere on the page.
 */
const nodes = [
    { id: "gateway", x: 40, y: 150, w: 112, label: "API Gateway", primary: true },
    { id: "a", x: 230, y: 40, w: 118, label: "Service" },
    { id: "b", x: 230, y: 150, w: 118, label: "Service", primary: true },
    { id: "c", x: 230, y: 260, w: 118, label: "Service" },
    { id: "cache", x: 420, y: 40, w: 100, label: "Cache" },
    { id: "store", x: 420, y: 150, w: 100, label: "Datastore", primary: true },
    { id: "search", x: 420, y: 260, w: 100, label: "Search" },
] as const;

const edges = [
    "M152 180 C190 180 190 70 230 70",
    "M152 180 L230 180",
    "M152 180 C190 180 190 290 230 290",
    "M348 70 L420 70",
    "M348 180 L420 180",
    "M348 290 L420 290",
    "M348 180 C384 180 384 70 420 70",
    "M348 180 C384 180 384 290 420 290",
];

export const HeroTopology = () => {
    const reduce = useReducedMotion();
    return (
        <svg viewBox="0 0 560 340" className="h-auto w-full" aria-hidden="true" focusable="false">
            <defs>
                <linearGradient id="edge" x1="0" x2="1">
                    <stop offset="0" stopColor="#1d4078" />
                    <stop offset="1" stopColor="#5b9bff" />
                </linearGradient>
            </defs>
            {edges.map((path, index) => (
                <motion.path
                    key={path}
                    d={path}
                    fill="none"
                    stroke="url(#edge)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 0.8 }}
                    transition={{ duration: 0.9, delay: 0.5 + index * 0.08, ease: [0.22, 1, 0.36, 1] }}
                />
            ))}
            {nodes.map((node, index) => (
                <motion.g
                    key={node.id}
                    initial={reduce ? false : { opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.25 + index * 0.07 }}
                >
                    <rect
                        x={node.x}
                        y={node.y}
                        width={node.w}
                        height={60}
                        rx={6}
                        fill={"primary" in node && node.primary ? "#0f2240" : "#ffffff"}
                        stroke={"primary" in node && node.primary ? "#0f2240" : "#b9c4d6"}
                    />
                    <text
                        x={node.x + node.w / 2}
                        y={node.y + 35}
                        textAnchor="middle"
                        fontFamily="'JetBrains Mono Variable', ui-monospace, monospace"
                        fontSize="12"
                        fill={"primary" in node && node.primary ? "#ffffff" : "#16305a"}
                    >
                        {node.label}
                    </text>
                    <circle cx={node.x + 14} cy={node.y + 14} r={3} fill="#5b9bff" />
                </motion.g>
            ))}
        </svg>
    );
};
