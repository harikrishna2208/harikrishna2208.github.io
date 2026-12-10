import type { Milestone } from "./types";

/**
 * Career journey, oldest first (the route reads left to right / top to bottom).
 *
 * Employment letters: InCred Financial Services (07/2023 - 09/2025), then Algebrik AI India Pvt Ltd, the
 * startup subsidiary InCred founded (10/2025 - present; Senior Software Engineer from 10/2026).
 *
 * The resume lists these achievements once for the whole tenure, without dates. They are assigned to the
 * three stops by theme (foundation work first, platform hardening later). Adjust here if you know exact timing.
 */
export const experience: Milestone[] = [
    {
        id: "avin",
        company: "Avin Systems Private Limited",
        role: "Software Engineer",
        period: "09/2021 – 01/2023",
        location: "Bengaluru, India",
        stack: ["Node.js", "Express.js", "PostgreSQL", "Sequelize", "JWT", "Nginx", "node-cron", "SendGrid"],
        contributions: [
            "Led the backend of a web and mobile app: RESTful APIs on Express.js with PostgreSQL and Sequelize, including schema design, migrations and query optimisation, deployed behind Nginx.",
            "Implemented JWT authentication with password validation, token issuance and role-based access control, plus scheduled jobs (node-cron) and transactional email (SendGrid).",
            "Built data aggregation APIs for client-facing dashboards and Node.js automation tools that cut manual audit and reporting effort.",
        ],
    },
    {
        id: "buzzboard",
        company: "BuzzBoard India Pvt Ltd",
        role: "Software Engineer",
        period: "01/2023 – 06/2023",
        location: "Remote, India",
        stack: ["Node.js", "Puppeteer", "MongoDB"],
        contributions: [
            "Developed Node.js scripts that automated workflows and data collection for a 10-member team.",
            "Built Puppeteer-based automation to collect and manage structured lead data in MongoDB.",
        ],
    },
    {
        id: "incred",
        company: "InCred Financial Services",
        role: "Software Engineer",
        period: "07/2023 – 09/2025",
        location: "Bengaluru, India",
        stack: ["Node.js", "TypeScript", "Python", "DynamoDB", "Redis", "AWS S3", "Textract", "EasyOCR"],
        contributions: [
            "Architected multi-tenant request handling across Node microservices, keeping each tenant's requests and data isolated and every request traceable end to end through W3C Trace Context (`traceparent`) propagation.",
            "Built shared base templates and modernised 15+ dependencies so new Node microservices start from a consistent foundation, cutting setup time by 30%.",
            "Built a generic Python document service for password-protected PDFs and Aadhaar / PAN verification pipelines using OCR, improving extraction accuracy by about 40%.",
        ],
    },
    {
        id: "algebrik-swe",
        company: "Algebrik AI",
        organisation: "InCred Financial Services",
        relation: "Startup subsidiary of",
        role: "Software Engineer",
        period: "10/2025 – 10/2026",
        location: "Bengaluru, India",
        stack: ["TypeScript", "Keycloak", "AWS API Gateway", "Jest", "OpenAPI", "Docker", "CI/CD"],
        contributions: [
            "Moved to Algebrik AI when InCred founded it as a startup subsidiary, continuing to own services on the lending platform.",
            "Secured APIs with Keycloak-issued JWTs behind AWS API Gateway, and maintained OpenAPI contracts with 80%+ unit and integration test coverage.",
            "Optimised Docker images with multi-stage builds in CI/CD, cutting build times by 33% across services.",
        ],
    },
    {
        id: "algebrik-senior",
        company: "Algebrik AI",
        organisation: "InCred Financial Services",
        relation: "Startup subsidiary of",
        role: "Senior Software Engineer",
        period: "10/2026 – Present",
        location: "Bengaluru, India",
        stack: ["TypeScript", "Zod", "Joi", "Node.js"],
        contributions: [
            "Promoted to Senior Software Engineer in October 2026.",
            "Drove the Joi to Zod schema migration for unified type safety across services, reducing rework by 40% and saving 2+ hours a day of interface maintenance.",
        ],
        current: true,
    },
];
