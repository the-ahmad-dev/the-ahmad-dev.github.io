import type { FlagshipProject, ProjectSummary } from "./types";

/*
 * Reviewed, anonymised project summaries. No names, links or metrics.
 * Each project says what the product does and the problem it addresses, the engineering
 * challenges involved, and what I personally contributed. Contribution statements lead with
 * what I designed, built, directed or reviewed, and name team-built work as team-built.
 */

export const flagshipProjects: readonly FlagshipProject[] = [
  {
    slug: "enterprise-ai-operations-assistant",
    order: 1,
    tier: "flagship",
    title: "Enterprise AI Operations Assistant",
    description:
      "A multi-tenant AI assistant that answers operational questions across several business systems and guides incident troubleshooting. The hard part is keeping an LLM agent predictable: misrouted questions, unsafe tool use and silent regressions after model changes.",
    highlights: [
      "Routing: replaced pattern-matching intent handling with structured-output classification and targeted guards for follow-ups, greetings and dates.",
      "Tool safety: guarded against unrecognised tool calls, serialised state-changing tools beside parallel read-only ones, and kept current-turn tool results in the context window.",
      "Behaviour validation: a three-layer test framework (static invariants, single-turn checks, multi-turn conversations) defined in YAML to catch regressions.",
      "Model change and state: migrated the platform across LLM model generations, fixed truncation caused by reasoning budgets and hardened conversation-state retention.",
    ],
    contribution:
      "Core engineer alongside a lead engineer and the product team. I fixed the agent's intent routing, built its tool-safety guards and behaviour-validation framework, carried out the model migration and traced production incidents to their root causes.",
    role: "Core engineer",
    technology: ["Python", "FastAPI", "LangGraph", "PostgreSQL + pgvector"],
    layout: "text-left",
    figure: "agent",
    figureCaption:
      "Agent orchestration: a router and guard direct each request, tools run with read/write separation, and people confirm consequential actions.",
  },
  {
    slug: "enterprise-lost-and-found-platform",
    order: 2,
    tier: "flagship",
    title: "Enterprise Lost & Found Platform",
    description:
      "A bilingual, white-label, multi-tenant platform for logging, matching and returning lost property. Each organisation's data must stay strictly separate while staff record found items, match them to owners and hand them back.",
    highlights: [
      "Tenant isolation enforced by the database itself: row-level security with per-request identities, checked by grant and policy tests.",
      "Authentication: short-lived tokens tied to server-side sessions, with rotating refresh tokens and instant revocation.",
      "Authorisation: organisation- and branch-scoped roles with an anti-escalation rule, re-evaluated on every request.",
      "Contract-first APIs: one test-frozen OpenAPI specification that generates the TypeScript and Dart clients for three web apps and a mobile app.",
    ],
    contribution:
      "Led backend architecture and technical direction. I implemented the database-enforced tenant isolation, authentication and authorisation foundations, defined the API contracts for the team-built web and mobile applications, and reviewed and merged backend work. Teammates built most product features and the client applications.",
    role: "Technical lead and backend architect",
    technology: ["Python", "FastAPI", "PostgreSQL RLS", "OpenAPI codegen"],
    layout: "text-right",
    figure: "tenant",
    figureCaption:
      "Tenant isolation: every request is confined to its own partition by a policy boundary in the database.",
  },
  {
    slug: "workforce-operations-platform",
    order: 3,
    tier: "flagship",
    title: "Workforce Operations Platform",
    description:
      "Two workforce systems: an HR and payroll platform, then a rebuild for work-day tracking, attendance and leave. Time rules are easy to get subtly wrong: shifts that cross midnight, corrections, probation eligibility and holidays that change after the fact.",
    highlights: [
      "Access control: permission-based roles, enforced by a test that fails if any code authorises by role name.",
      "Time model: shifts past midnight, flagged corrections, bounded reopening and expiry settled when read, with attendance derived read-only from work records.",
      "Leave engine: balances, probation eligibility, lead-scoped approvals and reversible recalculation when company holidays change.",
      "Quality gate: one command runs lockfile, lint and type checks, with backend tests written against a real PostgreSQL database.",
    ],
    contribution:
      "I designed and built both systems end to end: the domain model, API, database and web interface, plus the lint and test rules that keep the architecture consistent.",
    role: "End-to-end engineering",
    technology: ["Python", "FastAPI", "Next.js", "PostgreSQL"],
    layout: "band",
    figure: "workflow",
    figureCaption:
      "Domain and workflow modelling: entities, time and approvals shaped so attendance and leave balances derive from recorded facts.",
  },
];

export const featuredProjects: readonly ProjectSummary[] = [
  {
    slug: "ai-powered-financial-intelligence",
    order: 4,
    tier: "featured",
    title: "AI-Powered Financial Intelligence",
    description:
      "A multi-tenant product that answers finance questions from customers' connected accounting systems, which means connecting securely and keeping access tokens safe.",
    highlights: [
      "Connection lifecycle: securely stored, rotating access tokens, scheduled refresh and revocation on disconnect.",
      "Self-service sign-in: email verification, password reset, two-factor authentication and social login.",
    ],
    contribution:
      "I built the account-connection lifecycle, the authentication surface and most of the web frontend, and the first version of the natural-language-to-SQL assistant. Colleagues built data synchronisation, reporting and billing, and the later agent pipeline.",
    role: "Account connection, authentication and frontend",
  },
  {
    slug: "ai-enabled-commerce-platform",
    order: 5,
    tier: "featured",
    title: "AI-Enabled Commerce Platform",
    description:
      "A marketplace operations platform on a hosted commerce engine, with a distributor portal and a grounded AI assistant.",
    highlights: [
      "Passwordless CI/CD from GitHub to Azure, with no stored cloud credentials.",
      "One hardened container image with health checks, and versioned database migrations as the schema owner.",
    ],
    contribution:
      "I led technical delivery: I set the stack and hosting decisions, supervised the team, ran the QA programme, and built the deployment pipeline and Azure environment. The team built the application.",
    role: "Technical delivery lead",
  },
  {
    slug: "ai-recruitment-platform",
    order: 6,
    tier: "featured",
    title: "AI Recruitment Platform",
    description:
      "An AI-powered recruitment SaaS platform for screening candidates at volume, where product scope, subscription tiers and AI behaviour have to line up.",
    highlights: [
      "Product and technical direction: feature prioritisation, competitor analysis and the technical roadmap.",
      "A subscription model with add-ons and entitlements, planned so engineering could implement it.",
    ],
    contribution:
      "I led product and technical direction: prioritisation, the technical roadmap and the subscription and entitlement model, translating product requirements into work for the engineering team that built the platform.",
    role: "Product and technical direction",
  },
  {
    slug: "tender-intelligence-platform",
    order: 7,
    tier: "featured",
    title: "Tender Intelligence Platform",
    description:
      "A bilingual platform that helps bidders evaluate long tender documents and track their requirements, built on the principle that AI recommends and people decide.",
    highlights: [
      "Human-in-the-loop design: the AI recommends evaluations and people make the decisions.",
      "Delivered from requirements to a deployed client test environment in about a month.",
    ],
    contribution:
      "As technical project lead I turned the requirements into a delivery checklist, supervised the build, reviewed access control, set up the cloud environment and took the client's test environment live. The lead developer wrote the product code.",
    role: "Technical project lead",
  },
  {
    slug: "enterprise-document-intelligence",
    order: 8,
    tier: "featured",
    title: "Enterprise Document Intelligence",
    // Generalised for publication: infrastructure-as-code adoption only.
    description:
      "An enterprise document-AI platform whose cloud environments had been built by hand, so they could not be reviewed, repeated or changed safely.",
    highlights: [
      "Brought several live environments under Terraform by import, with no changes to live resources.",
      "Adoption conventions: exact-match configuration, destroy protection on data stores, and a written list of what stays unmanaged.",
    ],
    contribution:
      "I adopted the environments into infrastructure as code while preserving their intended configurations, set the conventions for doing it safely and fixed a private-network fault in a speech service. Other engineers built the core application.",
    role: "Infrastructure engineer",
  },
];

export const supportingProjects: readonly ProjectSummary[] = [
  {
    slug: "family-history-relationship-modeling",
    order: 9,
    tier: "supporting",
    title: "Family History & Relationship Modeling",
    description:
      "A privacy-first family-history application that records only what is known, with database-enforced integrity for partial and uncertain records and an accessible custom tree view.",
    highlights: [],
    contribution:
      "I designed and built it end to end, from the data model and integrity rules to the security design and the tree interface.",
    role: "End-to-end engineering",
  },
  {
    slug: "full-stack-ai-application-foundation",
    order: 10,
    tier: "supporting",
    title: "Full-Stack AI Application Foundation",
    description:
      "A reference architecture for authenticated, document-grounded AI chat: a layered backend, self-service authentication, traced retrieval and a typed frontend client.",
    highlights: [],
    contribution:
      "I designed and built it end to end, including the layered backend, the retrieval pipeline with per-answer traces and the typed client.",
    role: "End-to-end engineering",
  },
  {
    slug: "daily-practice-historical-records",
    order: 11,
    tier: "supporting",
    title: "Daily Practice & Historical Record Management",
    description:
      'A single-user ledger that separates "not recorded" from "missed", keeps a repayable backlog and aggregates inside PostgreSQL.',
    highlights: [],
    contribution:
      "I designed and built it end to end, from the uniqueness-backed data model to the installable mobile-first interface.",
    role: "End-to-end engineering",
  },
];
