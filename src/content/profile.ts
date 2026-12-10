import type { Profile, Summary } from "./types";

/**
 * Personal profile. Source of truth: resume (Harikrishna_24_11_2026.pdf).
 *
 * To add a GitHub link, append `{ id: "github", label: "GitHub", href: "https://github.com/<you>",
 * display: "github.com/<you>" }` to `links`. It will appear in the hero and contact sections automatically.
 */
export const profile: Profile = {
    name: "Harikrishna M",
    title: "Backend Engineer",
    location: "Bengaluru, India",
    headline:
        "I build multi-tenant backend systems and document pipelines that stay fast, secure and traceable.",
    intro: "Backend Engineer with 5+ years of experience in Node.js (TypeScript) and Python, most recently on a fintech lending platform. I own services end to end: API contracts, data access, security, testing and the delivery pipeline.",
    strengths: [
        "Node.js (TypeScript) and Python",
        "Microservices and multi-tenant design",
        "DynamoDB, Redis, Elasticsearch on AWS",
        "JWT security and OCR document pipelines",
    ],
    links: [
        {
            id: "email",
            label: "Email",
            href: "mailto:harikrishna2278@gmail.com",
            display: "harikrishna2278@gmail.com",
        },
        {
            id: "linkedin",
            label: "LinkedIn",
            href: "https://www.linkedin.com/in/harikrishna-m-66b7451b3",
            display: "linkedin.com/in/harikrishna-m-66b7451b3",
        },
    ],
    resume: {
        href: "Harikrishna_M_Resume.pdf",
        fileName: "Harikrishna_M_Resume.pdf",
        label: "Download resume",
    },
};

export const summary: Summary = {
    paragraphs: [
        "I am a backend engineer who prefers owning a module from API contract to production. At Algebrik AI, the startup subsidiary of InCred Financial Services, I built most of my services from scratch, on a lending platform where tenant isolation, data security and traceability are requirements, not extras.",
        "My work spans RESTful microservices on Node.js and TypeScript, low-latency data access with DynamoDB and Redis, an Elasticsearch search layer, and Python services for document processing and OCR-based KYC verification. I care about the engineering that surrounds the code: shared service templates, typed schemas, API documentation, tests and lean CI/CD builds.",
    ],
    metrics: [
        { value: "5+", label: "years building backend systems" },
        { value: "15+", label: "dependencies modernised across services" },
        { value: "80%+", label: "test coverage maintained on owned APIs" },
        { value: "33%", label: "faster Docker builds via multi-stage CI/CD" },
    ],
};
