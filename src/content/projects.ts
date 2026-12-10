import type { Project } from "./types";

/**
 * Case studies. Employer work is described at a publicly shareable level: the engineering problem and
 * approach, with no customer names, internal URLs or proprietary code. Numbers come from the resume only.
 * Add a `links` entry ({ label, href }) only when a real public repo or demo exists.
 */
export const projects: Project[] = [
    {
        id: "multi-tenant-platform",
        name: "Multi-tenant microservice platform",
        kind: "Platform engineering",
        summary:
            "Request handling and service foundations that let one set of Node microservices serve many tenants safely.",
        problem:
            "A lending platform serves several client organisations from shared services. Each tenant's data and requests must stay isolated, every request must be traceable across service hops, and new services should not each reinvent the same plumbing.",
        approach: [
            "Resolve the tenant from token claims at the edge of each service and carry it through the request lifecycle, so business code never passes a tenant argument by hand.",
            "Propagate the W3C Trace Context (`traceparent`) header across service calls so a single request can be followed end to end with a standard, tool-friendly identity.",
            "Package the shared concerns (tenant context, logging, config, schemas) into base templates used to create new Node microservices.",
            "Modernise 15+ dependencies in the templates so every new service starts on a current, consistent stack.",
        ],
        decisions: [
            {
                title: "Isolate by context, not by convention",
                detail: "Tenant identity lives in request-scoped context rather than being threaded through function signatures, which removes a whole class of cross-tenant mistakes.",
            },
            {
                title: "One template, many services",
                detail: "A shared base turns service creation into configuration plus domain code, and gives every team the same logging, error and config behaviour.",
            },
            {
                title: "Type-safe contracts",
                detail: "Led the Joi to Zod migration so request validation and TypeScript types come from one schema instead of two that drift apart.",
            },
        ],
        contribution:
            "Architected the multi-tenant request handling, built the base templates and drove the schema migration.",
        results: [
            "Service setup time cut by 30%.",
            "Rework reduced by 40% after the Zod migration.",
            "2+ hours a day saved on redundant interface maintenance.",
        ],
        stack: ["Node.js", "TypeScript", "Zod", "Microservices", "JWT"],
        diagram: {
            caption: "Tenant context flows from the token to every layer of a request.",
            stages: [
                { label: "Edge", nodes: ["API Gateway", "JWT claims"] },
                { label: "Service", nodes: ["Tenant middleware", "Request context"] },
                { label: "Logic", nodes: ["Controllers", "Services", "Repositories"] },
                { label: "Data", nodes: ["Per-tenant data access"] },
            ],
        },
        confidential: true,
        links: [],
    },
    {
        id: "api-and-search",
        name: "Low-latency APIs and search layer",
        kind: "API design",
        summary:
            "RESTful Node APIs backed by DynamoDB and Redis, with an Elasticsearch layer for searching application data.",
        problem:
            "Application data needs fast key-based reads for workflows and flexible search for operators, two access patterns a single store serves poorly.",
        approach: [
            "Model RESTful resources with OOP design patterns so controllers, services and repositories stay separable and testable.",
            "Serve hot reads from Redis in front of DynamoDB for low-latency access.",
            "Index application data into Elasticsearch to power search without loading the primary store.",
            "Author API contracts and Swagger / OpenAPI documentation alongside the code.",
        ],
        decisions: [
            {
                title: "Right store per access pattern",
                detail: "DynamoDB for predictable key lookups, Redis for repeated reads, Elasticsearch for search and filtering.",
            },
            {
                title: "Contract first",
                detail: "OpenAPI documents are written for each API, so consumers and tests share one description of behaviour.",
            },
            {
                title: "Test every API and case",
                detail: "Unit and integration tests in Jest cover each API and its cases, holding coverage at 80%+.",
            },
        ],
        contribution:
            "Designed and built the APIs, the caching approach and the Elasticsearch search layer, and wrote their contracts and tests.",
        results: ["80%+ test coverage maintained across owned APIs."],
        stack: ["Node.js", "TypeScript", "DynamoDB", "Redis", "Elasticsearch", "OpenAPI", "Jest"],
        diagram: {
            caption: "Reads take the cheapest path; search is served from its own index.",
            stages: [
                { label: "Client", nodes: ["REST request"] },
                { label: "API", nodes: ["Controller", "Service"] },
                { label: "Fast path", nodes: ["Redis cache", "DynamoDB"] },
                { label: "Search path", nodes: ["Elasticsearch index"] },
            ],
        },
        confidential: true,
        links: [],
    },
    {
        id: "document-service",
        name: "Document processing service",
        kind: "Python service",
        summary:
            "A generic Python service that unlocks, validates, compresses and extracts data from password-protected client PDFs.",
        problem:
            "Clients submit PDFs that are password protected, large and inconsistent. Downstream pipelines need clean, compact documents and structured data, without repeatedly fetching the same files.",
        approach: [
            "Decrypt and validate incoming PDFs, then compress them before storing in AWS S3.",
            "Extract content and add OCR for scanned pages to raise extraction accuracy.",
            "Generate PDFs from Pug HTML templates with Puppeteer.",
            "Reduce redundant S3 fetches in document-heavy pipelines.",
        ],
        decisions: [
            {
                title: "A generic service, not a one-off script",
                detail: "Decryption, validation, compression and extraction are separate steps, so any caller can reuse them for a different document type.",
            },
            {
                title: "Compress before storing",
                detail: "Smaller documents lower storage use and make later extraction cheaper.",
            },
            {
                title: "Cut repeat fetches",
                detail: "Tightened S3 document handling so the same document is not pulled again and again.",
            },
        ],
        contribution: "Built the service end to end and optimised the S3 document handling around it.",
        results: [
            "OCR improved extraction accuracy by about 40%.",
            "Redundant S3 fetch calls reduced by about 20%.",
            "Lower storage use and less manual extraction effort.",
        ],
        stack: ["Python", "PyMuPDF", "AWS S3", "AWS Textract", "Puppeteer", "PyTest"],
        diagram: {
            caption: "A document moves through independent, reusable stages.",
            stages: [
                { label: "Ingest", nodes: ["Protected PDF"] },
                { label: "Prepare", nodes: ["Decrypt", "Validate", "Compress"] },
                { label: "Extract", nodes: ["Text extraction", "OCR"] },
                { label: "Store", nodes: ["AWS S3"] },
            ],
        },
        confidential: true,
        links: [],
    },
    {
        id: "kyc-verification",
        name: "KYC identity verification pipelines",
        kind: "Document AI",
        summary:
            "Aadhaar and PAN verification that combines regex parsing with OCR, then redacts and encrypts personal data.",
        problem:
            "Identity documents arrive as images and PDFs. Fields must be extracted accurately, while the personal data inside is protected at every step.",
        approach: [
            "Run OCR with EasyOCR and AWS Textract to read document text.",
            "Parse the fields with regex rules tuned to each document format.",
            "Redact sensitive values and encrypt PII before it is stored.",
        ],
        decisions: [
            {
                title: "OCR plus rules",
                detail: "OCR supplies the text and deterministic regex parsing keeps field extraction predictable and testable.",
            },
            {
                title: "Protect data by default",
                detail: "Redaction and PII encryption are part of the pipeline, not an optional later step.",
            },
        ],
        contribution: "Developed the verification pipelines for both document types.",
        results: ["Accurate field extraction with redaction and PII encryption built in."],
        stack: ["Python", "EasyOCR", "AWS Textract", "Regex", "PyTest"],
        diagram: {
            caption: "Sensitive data is protected before it leaves the pipeline.",
            stages: [
                { label: "Input", nodes: ["Document image"] },
                { label: "Read", nodes: ["EasyOCR", "AWS Textract"] },
                { label: "Parse", nodes: ["Regex field rules"] },
                { label: "Protect", nodes: ["Redaction", "PII encryption"] },
            ],
        },
        confidential: true,
        links: [],
    },
    {
        id: "personal-rag",
        name: "Personal RAG service",
        kind: "Personal project",
        summary:
            "A retrieval-augmented generation API that answers questions with locally hosted LLMs, grounded in retrieved context.",
        problem:
            "I wanted to understand production LLM retrieval patterns hands on, without depending on a hosted model provider.",
        approach: [
            "Expose a FastAPI service that retrieves relevant context from a Qdrant vector store.",
            "Pass that context to a locally hosted LLM served by Ollama to produce the answer.",
        ],
        decisions: [
            {
                title: "Local by design",
                detail: "Running the model locally keeps experiments private and free of provider costs.",
            },
            {
                title: "Retrieval before generation",
                detail: "Answers are grounded in retrieved context rather than the model's memory alone.",
            },
        ],
        contribution: "Designed and built the service as a personal learning project.",
        results: [],
        stack: ["Python", "FastAPI", "Qdrant", "Ollama"],
        diagram: {
            caption: "Retrieve first, then generate.",
            stages: [
                { label: "Ask", nodes: ["FastAPI endpoint"] },
                { label: "Retrieve", nodes: ["Qdrant vector store"] },
                { label: "Generate", nodes: ["Ollama local LLM"] },
                { label: "Answer", nodes: ["Grounded response"] },
            ],
        },
        confidential: false,
        links: [],
    },
];
