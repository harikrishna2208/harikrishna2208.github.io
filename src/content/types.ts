/** Shared content types. Every data file in this folder is checked against these. */

export interface SocialLink {
    id: "email" | "linkedin" | "github";
    label: string;
    href: string;
    /** Text shown to users, e.g. the email address or profile path. */
    display: string;
}

export interface Profile {
    name: string;
    title: string;
    location: string;
    headline: string;
    intro: string;
    /** Short, scannable strengths shown in the hero. */
    strengths: string[];
    /** Optional links. A link is only rendered when it is present. */
    links: SocialLink[];
    resume: { href: string; fileName: string; label: string };
}

export interface Metric {
    value: string;
    label: string;
}

export interface Summary {
    paragraphs: string[];
    metrics: Metric[];
}

export interface Milestone {
    id: string;
    company: string;
    /** Parent organisation shown under the company name, when different. */
    organisation?: string;
    /** How the company relates to `organisation`, e.g. "Startup subsidiary of". */
    relation?: string;
    role: string;
    period: string;
    location: string;
    stack: string[];
    contributions: string[];
    /** Marks the current role so it can be highlighted on the route. */
    current?: boolean;
}

export interface SkillGroup {
    id: string;
    title: string;
    blurb: string;
    skills: { name: string; note?: string }[];
}

export interface DiagramStage {
    label: string;
    nodes: string[];
}

export interface Project {
    id: string;
    name: string;
    kind: string;
    summary: string;
    problem: string;
    approach: string[];
    decisions: { title: string; detail: string }[];
    contribution: string;
    results: string[];
    stack: string[];
    diagram: { caption: string; stages: DiagramStage[] };
    /** True when the work was done for an employer and is described at a high level only. */
    confidential: boolean;
    links: { label: string; href: string }[];
}

export interface KnowledgeTopic {
    id: string;
    title: string;
    icon: "layers" | "plug" | "database" | "shield" | "gauge" | "file" | "braces";
    claim: string;
    reasoning: string[];
    evidence: string;
}

export interface Education {
    degree: string;
    institution: string;
    period: string;
    location: string;
    score: string;
}

export interface Award {
    title: string;
    issuer: string;
    reason: string;
}
