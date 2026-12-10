import type { SkillGroup } from "./types";

/** Only technologies named in the resume. `note` is optional context, not a proficiency claim. */
export const skillGroups: SkillGroup[] = [
    {
        id: "languages",
        title: "Languages and frameworks",
        blurb: "Where I write most of my production code.",
        skills: [
            { name: "Node.js (TypeScript)" },
            { name: "NestJS" },
            { name: "Express.js" },
            { name: "Python" },
            { name: "FastAPI" },
            { name: "Flask" },
            { name: "React", note: "basic" },
        ],
    },
    {
        id: "architecture",
        title: "API and architecture",
        blurb: "How services are shaped, secured and documented.",
        skills: [
            { name: "RESTful APIs" },
            { name: "Microservices" },
            { name: "Multi-tenant design" },
            { name: "JWT and Keycloak" },
            { name: "W3C Trace Context" },
            { name: "Swagger / OpenAPI" },
            { name: "OOP design patterns" },
        ],
    },
    {
        id: "data",
        title: "Data stores",
        blurb: "Chosen per access pattern, not by habit.",
        skills: [
            { name: "DynamoDB" },
            { name: "Redis" },
            { name: "Elasticsearch / OpenSearch" },
            { name: "PostgreSQL", note: "Sequelize" },
            { name: "MongoDB" },
        ],
    },
    {
        id: "cloud",
        title: "Cloud and delivery",
        blurb: "Shipping services reliably.",
        skills: [
            { name: "AWS API Gateway" },
            { name: "AWS S3" },
            { name: "Docker" },
            { name: "CI/CD" },
            { name: "Nginx" },
            { name: "Git" },
        ],
    },
    {
        id: "quality",
        title: "Testing and document AI",
        blurb: "Verification, extraction and the tests around them.",
        skills: [
            { name: "Jest" },
            { name: "PyTest" },
            { name: "AWS Textract" },
            { name: "EasyOCR" },
            { name: "PyMuPDF" },
            { name: "Puppeteer" },
        ],
    },
];
