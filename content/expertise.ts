import type { Discipline } from "./types";

/**
 * The six engineering disciplines. Homepage and Expertise page share this single source.
 * Each one states the problems it solves, the practices applied and the decisions I make.
 */
export const disciplines: readonly Discipline[] = [
  {
    title: "Hands-on software engineering",
    summary:
      "I design, build, debug and ship software end to end, and stay in the code while leading.",
    highlights: [
      "Tests against real databases",
      "Architecture rules enforced by lint",
      "Root cause before patch",
    ],
    description:
      "Most of my work is writing, reviewing and debugging production code. The habits below keep a codebase consistent as it and the team grow.",
    problems: [
      "Turning loosely defined requirements into working, maintainable software",
      "Defects that are hard to reproduce, and regressions that return",
      "Architecture that drifts as a team grows",
    ],
    practices: [
      "Backend tests written against real databases, with per-test rollback",
      "Architecture rules enforced by lint and tests",
      "Root cause before patch",
      "AI-assisted, engineering-led development: I design and direct, then review and validate",
    ],
    decisions: [
      "Language and framework for each problem",
      "What to enforce automatically and what to leave to review",
    ],
    technology: ["Python", "TypeScript", "JavaScript", "Go", "SQL"],
    appliedIn: [
      "Workforce Operations Platform",
      "Family History & Relationship Modeling",
      "Full-Stack AI Application Foundation",
    ],
  },
  {
    title: "AI and LLM application engineering",
    summary:
      "LLM products that behave predictably: structured outputs, deterministic routing, regression tests.",
    highlights: [
      "Hybrid deterministic and LLM orchestration",
      "Tool execution safety, bounded state",
      "Human-in-the-loop design",
    ],
    description:
      "LLM products that behave predictably: structured outputs, deterministic routing where it matters, safe tool execution and regression tests for fixed issues.",
    problems: [
      "Agents that misroute questions, invent tools or regress after a model change",
      "Answers that must be grounded in a user's own documents",
      "Deciding what AI should recommend and what code or people should decide",
    ],
    practices: [
      "Structured-output contracts and deterministic routing where it matters",
      "Guarded tool execution and bounded conversation state",
      "Layered behaviour validation for fixed issues",
      "Retrieval with a trace for every answer",
    ],
    decisions: [
      "Where AI recommends and where code or people decide",
      "Provider-agnostic boundaries, so models can be swapped or migrated",
      "Which actions need a person's confirmation",
    ],
    technology: ["LangGraph", "LangChain", "Tool calling", "Structured outputs", "RAG", "pgvector"],
    appliedIn: [
      "Enterprise AI Operations Assistant",
      "Full-Stack AI Application Foundation",
      "Tender Intelligence Platform",
    ],
  },
  {
    title: "Backend and system architecture",
    summary:
      "Layered, multi-tenant backends with important rules enforced in the database and in tests.",
    highlights: [
      "Isolation inside PostgreSQL",
      "Rotating-session authentication",
      "Contract-first APIs",
    ],
    description:
      "Layered, multi-tenant backends in which the important rules live in the database and in tests, not only in application code.",
    problems: [
      "Keeping each tenant's data separate by construction",
      "Sign-in and permissions that can be revoked immediately",
      "Changing a schema that already holds live data",
    ],
    practices: [
      "Row-level security, roles and grants",
      "Constraints, triggers and atomic operations for integrity",
      "Contract-first APIs with a committed specification and generated clients",
      "Reversible migrations and layered, modular design",
    ],
    decisions: [
      "Modular monolith or separate services",
      "Which rules the database enforces",
      "Session and token design",
      "Recorded as written architecture decisions",
    ],
    technology: ["FastAPI", "SQLAlchemy / SQLModel", "PostgreSQL", "Redis", "OpenAPI", "OIDC with PKCE"],
    appliedIn: [
      "Enterprise Lost & Found Platform",
      "Workforce Operations Platform",
      "Family History & Relationship Modeling",
    ],
  },
  {
    title: "Cloud infrastructure and DevOps",
    summary:
      "Responsible for infrastructure across my projects, including where I am not building features.",
    highlights: [
      "Terraform, Docker, passwordless CI/CD",
      "Workload separation on Azure and Google Cloud",
      "Networking, DNS, certificates, monitoring",
    ],
    description:
      "I am responsible for infrastructure across my projects, including those where I am not building features. My strongest platforms are Microsoft Azure and Google Cloud.",
    problems: [
      "Hand-built environments that cannot be reviewed, repeated or changed safely",
      "Slow requests caused by background work in the same process",
      "Deployments that depend on stored cloud credentials",
    ],
    practices: [
      "Bringing live environments under Terraform while preserving their intended configurations",
      "Moving background workloads into separate jobs and functions",
      "Multi-stage containers with health checks",
      "Passwordless CI/CD",
    ],
    decisions: [
      "Cloud provider, hosting path and deployment strategy",
      "Right-sized resources and infrastructure cost",
      "Networking, DNS, certificates and production monitoring",
    ],
    technology: [
      "Azure",
      "Google Cloud",
      "Cloud Run Jobs",
      "Azure Function Apps",
      "Docker",
      "Terraform",
      "GitHub Actions",
    ],
    appliedIn: [
      "Enterprise Document Intelligence",
      "AI-Enabled Commerce Platform",
      "Enterprise AI Operations Assistant",
    ],
  },
  {
    title: "Full-stack product development",
    summary:
      "The whole product surface: typed APIs, accessible interfaces and the glue between them.",
    highlights: [
      "Generated typed API clients",
      "Loading, error, empty and no-access states",
      "Accessible custom interactions",
    ],
    description:
      "The whole product surface: typed APIs, interfaces that handle every state, and the glue between them.",
    problems: [
      "Keeping an API and several interfaces in step as both change",
      "Screens that handle loading, errors, empty data and no access consistently",
      "Custom interactions that must stay keyboard-accessible",
    ],
    practices: [
      "Typed clients generated from one API specification",
      "Design-system rules enforced by lint",
      "Permission-aware navigation and consistent state handling",
      "Keyboard-accessible custom interactions",
    ],
    decisions: [
      "Frontend architecture and data-fetching approach",
      "What to generate and what to hand-write",
    ],
    technology: ["React", "Next.js", "TypeScript", "Tailwind CSS", "TanStack Query", "Redux", "Material UI"],
    appliedIn: [
      "Family History & Relationship Modeling",
      "Workforce Operations Platform",
      "AI-Powered Financial Intelligence",
    ],
  },
  {
    title: "Technical leadership and delivery",
    summary:
      "Architecture, delivery plans, review, release readiness, mentoring and client communication.",
    highlights: [
      "Written build briefs and acceptance checks",
      "Route-by-route access reviews",
      "Scope control with a change process",
    ],
    description:
      "Technical direction and delivery for my projects: architecture, plans and estimates, review and release approval, mentoring, and communication with clients.",
    problems: [
      "Turning client requirements into a plan with clear scope and estimates",
      "Keeping a team's code consistent and its releases safe",
      "Making technical trade-offs and recording them",
    ],
    practices: [
      "Written build briefs and acceptance checks",
      "Pull-request review, QA-report review and release approval",
      "Scope control with a written change process",
      "Mentoring, onboarding and technical interviews",
    ],
    decisions: [
      "Stack, architecture and hosting for each project",
      "What is in scope and what waits",
      "When a release is ready",
    ],
    technology: [],
    appliedIn: [
      "Tender Intelligence Platform",
      "AI-Enabled Commerce Platform",
      "AI Recruitment Platform",
    ],
  },
];
