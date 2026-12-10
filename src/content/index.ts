export { awards, education } from "./education.ts";
export { experience } from "./experience.ts";
export { knowledgeTopics } from "./knowledge.ts";
export { profile, summary } from "./profile.ts";
export { projects } from "./projects.ts";
export { skillGroups } from "./skills.ts";
export type * from "./types";

/** Section registry: drives the navigation and keeps ids consistent with each section component. */
export const sections = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "journey", label: "Journey" },
    { id: "projects", label: "Projects" },
    { id: "engineering", label: "Engineering" },
    { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof sections)[number]["id"];
