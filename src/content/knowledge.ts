import type { KnowledgeTopic } from "./types";

/**
 * Engineering thinking, each topic tied to work listed on the resume. `reasoning` explains the trade-off
 * behind the choice; `evidence` points at where it was applied.
 */
export const knowledgeTopics: KnowledgeTopic[] = [
    {
        id: "multi-tenancy",
        title: "Multi-tenancy and traceability",
        icon: "layers",
        claim: "Isolation should be structural, so that doing the wrong thing is hard.",
        reasoning: [
            "Derive tenant identity once, from the request's token claims, and keep it in request-scoped context instead of passing it through every function.",
            "Propagate the W3C Trace Context (`traceparent`) header across service boundaries, so an incident can be followed from the first hop to the last using a standard that tooling understands.",
            "Keep per-tenant behaviour in configuration, not in scattered conditionals inside business logic.",
        ],
        evidence: "Architected multi-tenant request handling across Node microservices.",
    },
    {
        id: "api-design",
        title: "REST API design and contracts",
        icon: "plug",
        claim: "An API is a promise, so write the promise down before the code.",
        reasoning: [
            "Describe each endpoint in OpenAPI so clients, tests and reviewers share one definition.",
            "Layer controllers, services and repositories with OOP patterns so HTTP concerns stay out of business logic.",
            "Test each API and each case, because contract drift is cheapest to catch at the boundary.",
        ],
        evidence: "Authored Swagger / OpenAPI contracts and kept 80%+ coverage with Jest and PyTest.",
    },
    {
        id: "data-access",
        title: "Data access and caching",
        icon: "database",
        claim: "Pick the store for the access pattern, then avoid asking twice.",
        reasoning: [
            "DynamoDB suits predictable key lookups, Redis absorbs repeated reads, and Elasticsearch handles search that a key-value store cannot.",
            "Repeated fetches of the same object are wasted bandwidth, so document handling should be designed to avoid them.",
            "Relational work (schema design, migrations, query optimisation) still matters when the data is relational.",
        ],
        evidence:
            "Redis with DynamoDB for low latency, an Elasticsearch search layer, and about 20% fewer redundant S3 fetches.",
    },
    {
        id: "type-safety",
        title: "Type safety across services",
        icon: "braces",
        claim: "Validation and types should come from the same source.",
        reasoning: [
            "Two parallel definitions of a shape, one for runtime and one for the compiler, eventually disagree.",
            "A single schema that produces both removes the maintenance and the class of bugs between them.",
            "Migrate deliberately, service by service, with shared conventions so the team moves together.",
        ],
        evidence: "Drove the Joi to Zod migration: 40% less rework and 2+ hours a day saved.",
    },
    {
        id: "security",
        title: "Security and sensitive data",
        icon: "shield",
        claim: "Treat personal data as dangerous from the first byte.",
        reasoning: [
            "Authenticate at the gateway with Keycloak-issued JWTs and let downstream services read the claims they need.",
            "Redact and encrypt PII inside the pipeline, before data is stored or passed on.",
            "Use role-based access control when different users need different capabilities.",
        ],
        evidence:
            "Keycloak JWT behind AWS API Gateway, PII encryption in KYC pipelines, RBAC on earlier projects.",
    },
    {
        id: "delivery",
        title: "Reliability through delivery",
        icon: "gauge",
        claim: "A fast, boring pipeline is a reliability feature.",
        reasoning: [
            "Multi-stage Docker builds produce smaller images and keep build tooling out of what ships.",
            "Quicker builds shorten the feedback loop, so changes are smaller and safer.",
            "Shared base templates make every new service inherit the same conventions.",
        ],
        evidence: "Cut build times by 33% and setup time by 30% across services.",
    },
    {
        id: "document-pipelines",
        title: "Document and OCR pipelines",
        icon: "file",
        claim: "Break messy input into small stages you can test.",
        reasoning: [
            "Separate decryption, validation, compression and extraction so each step has one job and its own tests.",
            "Combine OCR with deterministic parsing: the model reads, rules decide.",
            "Measure the result. Adding OCR improved extraction accuracy by about 40%.",
        ],
        evidence: "A generic Python document service and Aadhaar / PAN verification pipelines.",
    },
];
