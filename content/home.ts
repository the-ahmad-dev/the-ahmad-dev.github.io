import { disciplines } from "./expertise";
import { education, roles } from "./experience";
import type { TechGroup, TitledText } from "./types";

export const hero = {
  eyebrow: "Senior Software Engineer",
  name: "Ahmad Ali",
  /** The final word is rendered in the accent colour. */
  tagline: "Engineering intelligent systems.",
  intro:
    "I design and build AI-powered products, backend systems and cloud infrastructure, and lead engineering teams to deliver reliable software.",
  caption: "AI engineering · Azure and Google Cloud",
  /** The four layers of the illustration, each linking to its discipline on the Expertise page. */
  legend: [
    { label: "Full-stack interfaces", href: "/expertise/#discipline-5" },
    { label: "AI and LLM systems", href: "/expertise/#discipline-2" },
    { label: "Backend and data", href: "/expertise/#discipline-3" },
    { label: "Cloud and DevOps", href: "/expertise/#discipline-4" },
  ],
} as const;

export const work = {
  label: "01 / Work",
  title: "Selected engineering work",
  description:
    "Anonymised projects across AI systems, multi-tenant platforms and workforce software.",
  moreLabel: "More projects",
} as const;

export const expertise = {
  label: "02 / Expertise",
  title: "What I do, and how I do it.",
  description: "Six areas, with the practices behind them.",
  /** Homepage view of the shared disciplines. */
  areas: disciplines.map((d) => ({
    title: d.title,
    description: d.summary,
    practices: d.highlights,
  })),
} as const;

export const technology = {
  label: "03 / Technology",
  title: "Technology, by discipline.",
  description: "The languages and tools I use across the work above.",
  groups: [
    { label: "Programming languages", items: ["Python", "TypeScript", "JavaScript", "Go", "SQL"] },
    {
      label: "AI engineering",
      items: [
        "LangGraph",
        "LangChain",
        "Tool calling",
        "Structured outputs",
        "Retrieval-augmented generation",
        "pgvector",
        "LLM behaviour testing",
        "Model migration",
        "Human-in-the-loop design",
      ],
    },
    {
      label: "Backend and data",
      items: [
        "FastAPI",
        "SQLAlchemy / SQLModel",
        "Alembic",
        "PostgreSQL",
        "Row-level security",
        "Redis",
        "REST and OpenAPI",
        "OAuth 2.0 / OIDC",
      ],
    },
    {
      label: "Frontend",
      items: [
        "React",
        "Next.js",
        "Tailwind CSS",
        "TanStack Query",
        "Redux",
        "Material UI",
        "Generated API clients",
      ],
    },
    {
      label: "Cloud infrastructure and DevOps",
      items: [
        "Microsoft Azure",
        "Google Cloud",
        "Cloud Run and Cloud Run Jobs",
        "Azure Function Apps",
        "Docker",
        "Terraform",
        "GitHub Actions",
        "Cloud networking",
      ],
    },
  ] satisfies readonly TechGroup[],
} as const;

export const leadership = {
  label: "04 / Leadership",
  title: "Leading engineers without leaving the code.",
  statement:
    "I lead a multidisciplinary team of engineers, QA and design while staying hands-on, and I am responsible for technical direction across my projects: architecture, delivery and the trade-offs between them.",
  items: [
    {
      title: "Technical decisions",
      body: "Technology stacks, system and database architecture, cloud providers, infrastructure and deployment strategy.",
    },
    {
      title: "Delivery",
      body: "From client requirements to estimates, milestones and demos, with clear communication when scope or timelines shift.",
    },
    {
      title: "Engineering quality",
      body: "Pull-request review, QA-report review, defect prioritisation and release readiness.",
    },
    {
      title: "People",
      body: "Mentoring, onboarding, evaluation and technical interviews, with AI-assisted development and automated testing part of how the team works.",
    },
    {
      title: "Production",
      body: "Monitoring, incident response, critical fixes and infrastructure cost for my projects.",
    },
  ] satisfies readonly TitledText[],
} as const;

export const experience = {
  label: "05 / Experience",
  title: "From full-stack engineer to technical lead.",
  entries: roles,
  education,
} as const;

export const principles = {
  label: "06 / Principles",
  title: "How I like to build.",
  items: [
    {
      title: "Rules in the right place.",
      body: "Security and integrity rules live in the database and in tests, not only in application code.",
    },
    {
      title: "AI recommends, people decide.",
      body: "Deterministic code for anything that must be exact; people in the loop for consequential decisions.",
    },
    {
      title: "Root causes over patches.",
      body: "Trace a failure to its cause and fix it there.",
    },
    {
      title: "Write it down.",
      body: "Product rules before building, contracts while building, handovers after.",
    },
  ] satisfies readonly TitledText[],
} as const;

export const contact = {
  label: "07 / Contact",
  title: "Let's talk about the work.",
  lead: "I am glad to talk about engineering, AI systems and technical leadership. Feel free to reach me by email or phone.",
} as const;
