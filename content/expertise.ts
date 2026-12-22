import type { Discipline } from "./types";

/** The six engineering disciplines. Homepage and Expertise page share this single source. */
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
      "I design, build, debug and ship software end to end, and stay in the code while leading.",
    practices: [
      "Tests against real databases",
      "Contract-first APIs with generated clients",
      "Architecture rules enforced by lint and tests",
      "Root cause before patch",
      "AI-assisted, engineering-led development",
    ],
    technology: ["Python", "Go", "TypeScript", "JavaScript", "SQL"],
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
    practices: [
      "Hybrid deterministic and LLM orchestration",
      "Structured-output contracts",
      "Bounded conversation state",
      "Model-generation migrations",
      "Layered behaviour validation",
      "Retrieval with per-answer traces",
      "Human-in-the-loop review",
    ],
    technology: [
      "LangGraph",
      "LangChain",
      "Tool calling",
      "Structured outputs",
      "Retrieval-augmented generation",
      "pgvector",
    ],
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
      "Layered, multi-tenant backends with important rules enforced in the database and in tests.",
    practices: [
      "Row-level security, roles and grants",
      "Database constraints and triggers",
      "Atomic operations and work queues",
      "Layered, modular design",
      "Written architecture decisions and API contracts",
    ],
    technology: [
      "FastAPI",
      "SQLAlchemy / SQLModel",
      "PostgreSQL",
      "Redis",
      "OpenAPI",
      "OIDC with PKCE",
    ],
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
      "Responsible for infrastructure across my projects, including where I am not building features. My strongest platforms are Microsoft Azure and Google Cloud.",
    practices: [
      "Separating background workloads from request-serving processes",
      "Multi-stage containers with health checks",
      "Passwordless CI/CD",
      "Bringing hand-built environments under Terraform while preserving their intended configurations",
      "Written handovers",
    ],
    technology: [
      "Azure",
      "Google Cloud (Cloud Run, Cloud Run Jobs)",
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
      "The whole product surface: typed APIs, accessible interfaces and the glue between them.",
    practices: [
      "Generated typed API clients",
      "Loading, error, empty and no-access states",
      "Design-system rules enforced by lint",
      "Accessible custom interactions",
    ],
    technology: [
      "React",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "TanStack Query",
      "Redux",
      "Material UI",
    ],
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
      "Architecture, delivery plans, review, release readiness, mentoring and client communication.",
    practices: [
      "Written build briefs and acceptance checks",
      "Route-by-route access reviews",
      "Scope control with a written change process",
      "Verifying fix notes against the code",
    ],
    technology: [],
    appliedIn: [
      "Tender Intelligence Platform",
      "AI-Enabled Commerce Platform",
      "AI Recruitment Platform",
    ],
  },
];

export const engineeringPractices: readonly { title: string; body: string }[] = [
  { title: "Rules enforced where they matter.", body: "Integrity and security constraints in the database and in tests." },
  { title: "Contracts first.", body: "One committed API specification generating every client." },
  { title: "Architecture as tests.", body: "Permission, schema-drift and design-system rules fail the build." },
  { title: "Tests on real databases.", body: "Per-test rollback instead of heavy mocking." },
  { title: "Deterministic where it must be exact.", body: "LLMs for open-ended work, code for exact work." },
  { title: "Write it down.", body: "Decisions, scope, contracts, limitations." },
  { title: "Clear scope and estimates.", body: "What is in, out and later, with stated assumptions." },
  { title: "AI-assisted, engineering-led.", body: "Heavy, deliberate use of AI tools; I design, direct, review and validate." },
];
