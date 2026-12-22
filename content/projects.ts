import type { FlagshipProject, ProjectSummary } from "./types";

/*
 * Reviewed, anonymised project summaries. No names, links or metrics.
 * Each project has a description (what it is) and a contribution (what I did and who I worked
 * with). The homepage shows both as one paragraph; the Work page shows them separately.
 */

type Base = Omit<ProjectSummary, "summary">;

function withSummary<T extends Base>(project: T): T & { summary: string } {
  return { ...project, summary: `${project.description} ${project.contribution}` };
}

export const flagshipProjects: readonly FlagshipProject[] = [
  withSummary({
    slug: "enterprise-ai-operations-assistant",
    order: 1,
    tier: "flagship" as const,
    title: "Enterprise AI Operations Assistant",
    description:
      "A multi-tenant LLM agent that answers cross-system operational questions and guides incident troubleshooting.",
    contribution:
      "I focused on reliability, working alongside the product team that built the platform: routing, safe tool execution, bounded state and regression testing.",
    role: "Primary engineer, with the product team",
    technology: ["Python", "FastAPI", "LangGraph", "PostgreSQL + pgvector"],
    layout: "text-left" as const,
    figure: "agent" as const,
    figureCaption:
      "Agent orchestration: a router and guard direct each request, tools run with read/write separation, and people confirm consequential actions.",
  }),
  withSummary({
    slug: "enterprise-lost-and-found-platform",
    order: 2,
    tier: "flagship" as const,
    title: "Enterprise Lost & Found Platform",
    description:
      "A bilingual, white-label, multi-tenant platform for logging, matching and returning lost property.",
    contribution:
      "As technical lead and backend architect I designed the architecture and the database-enforced tenant isolation, working with a teammate who built most of the product features.",
    role: "Technical lead and backend architect",
    technology: ["Python", "FastAPI", "PostgreSQL RLS", "OpenAPI codegen"],
    layout: "text-right" as const,
    figure: "tenant" as const,
    figureCaption:
      "Tenant isolation: every request is confined to its own partition by a policy boundary in the database.",
  }),
  withSummary({
    slug: "workforce-operations-platform",
    order: 3,
    tier: "flagship" as const,
    title: "Workforce Operations Platform",
    description:
      "Two workforce systems: an HR and payroll platform, then a rebuild for work-day tracking, attendance and leave.",
    contribution:
      "I designed and built both end to end, modelling the domain so attendance and leave balances derive from recorded facts, with architecture rules enforced by lint and tests.",
    role: "End-to-end engineering",
    technology: ["Python", "FastAPI", "Next.js", "PostgreSQL"],
    layout: "band" as const,
    figure: "workflow" as const,
    figureCaption:
      "Domain and workflow modelling: entities, time and approvals shaped so attendance and leave balances derive from recorded facts.",
  }),
];

export const featuredProjects: readonly ProjectSummary[] = [
  withSummary({
    slug: "ai-powered-financial-intelligence",
    order: 4,
    tier: "featured" as const,
    title: "AI-Powered Financial Intelligence",
    description:
      "A multi-tenant financial-data AI product that answers finance questions from connected accounting systems.",
    contribution:
      "As primary developer I built the account-connection lifecycle, authentication and most of the web frontend; colleagues built data synchronisation, reporting and billing.",
    role: "Primary developer",
  }),
  withSummary({
    slug: "ai-enabled-commerce-platform",
    order: 5,
    tier: "featured" as const,
    title: "AI-Enabled Commerce Platform",
    description:
      "A marketplace operations platform on a hosted commerce engine, with a distributor portal and a grounded AI assistant.",
    contribution:
      "I led technical delivery and built the deployment path, alongside a small engineering team that built the application.",
    role: "Technical delivery lead",
  }),
  withSummary({
    slug: "ai-recruitment-platform",
    order: 6,
    tier: "featured" as const,
    title: "AI Recruitment Platform",
    description: "An AI-powered recruitment SaaS platform for screening candidates at volume.",
    contribution:
      "I led product and technical direction, including prioritisation, the technical roadmap and the entitlement model, alongside an engineering team that built the platform.",
    role: "Product and technical direction",
  }),
  withSummary({
    slug: "tender-intelligence-platform",
    order: 7,
    tier: "featured" as const,
    title: "Tender Intelligence Platform",
    description:
      "A bilingual tendering platform built on the principle that AI recommends and people decide.",
    contribution:
      "As technical project lead I turned requirements into a delivery checklist, supervised the build, reviewed access control and set up the cloud path, working with the lead developer who wrote the product code.",
    role: "Technical project lead",
  }),
  withSummary({
    slug: "enterprise-document-intelligence",
    order: 8,
    tier: "featured" as const,
    title: "Enterprise Document Intelligence",
    // Generalised for publication: infrastructure-as-code adoption only.
    description: "Several live, hand-built cloud environments brought under Terraform.",
    contribution:
      "I adopted them into infrastructure as code while preserving their intended configurations, alongside the engineers who built the core application.",
    role: "Infrastructure engineer",
  }),
];

export const supportingProjects: readonly ProjectSummary[] = [
  withSummary({
    slug: "family-history-relationship-modeling",
    order: 9,
    tier: "supporting" as const,
    title: "Family History & Relationship Modeling",
    description:
      "A privacy-first family-history application that records only what is known, with database-enforced integrity for partial and uncertain records and an accessible custom tree view.",
    contribution: "I designed and built it end to end.",
    role: "End-to-end engineering",
  }),
  withSummary({
    slug: "full-stack-ai-application-foundation",
    order: 10,
    tier: "supporting" as const,
    title: "Full-Stack AI Application Foundation",
    description:
      "A reference architecture for authenticated, document-grounded AI chat: a layered backend, self-service authentication, traced retrieval and a typed frontend client.",
    contribution: "I designed and built it end to end.",
    role: "End-to-end engineering",
  }),
  withSummary({
    slug: "daily-practice-historical-records",
    order: 11,
    tier: "supporting" as const,
    title: "Daily Practice & Historical Record Management",
    description:
      'A single-user ledger that separates "not recorded" from "missed", keeps a repayable backlog and aggregates inside PostgreSQL.',
    contribution: "I designed and built it end to end.",
    role: "End-to-end engineering",
  }),
];
