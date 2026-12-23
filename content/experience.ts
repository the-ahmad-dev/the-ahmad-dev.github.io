import type { Education, Role } from "./types";

/** Career history, newest first. Titles and periods follow the approved chronology. */
export const roles: readonly Role[] = [
  {
    employer: "Kcube AI",
    title: "Technical Project Manager",
    period: "Aug 2025 – present",
    summary:
      "Technical lead for client AI and SaaS projects. I make the architecture and infrastructure decisions, stay hands-on in the code and lead a multidisciplinary team.",
    current: true,
    handsOn: [
      "Designed and built the backend foundation of a multi-tenant platform as technical lead and backend architect: database-enforced tenant isolation, rotating-session authentication and the API contracts that generate its web and mobile clients.",
      "Built the behaviour-validation framework and tool-safety guards that keep an LLM agent platform predictable, and carried out its migration across model generations.",
      "Built the accounting-platform connection lifecycle, the authentication surface and much of the web frontend of a financial-data AI product.",
      "Brought live, hand-built cloud environments under Terraform without changing them, and built passwordless CI/CD and container deployments on Azure.",
      "Moved background workloads out of request-serving processes into serverless jobs and functions on Azure and Google Cloud, and right-sized infrastructure.",
      "Own production for my projects: monitoring, incident response, critical fixes, maintenance and infrastructure cost.",
    ],
    leadership: [
      "Lead a multidisciplinary team of engineers, QA and design.",
      "Make the technical decisions on my projects: technology stacks, system and database architecture, cloud providers, infrastructure and deployment strategy.",
      "Turn client requirements into delivery plans (analysis, clarification, feature breakdown, estimates, timelines and milestones), then lead execution, demos and client communication.",
      "Review pull requests and approve merges and releases; review QA reports and prioritise defects.",
      "Define and review application and infrastructure security: authentication, authorisation, data isolation and cloud security configuration.",
      "Mentor, onboard and evaluate engineers; interview and recommend technical candidates.",
      "Introduce and govern AI-assisted development, automated testing and AI-assisted browser testing across the team.",
    ],
  },
  {
    employer: "Kcube AI",
    title: "Senior Full-Stack Engineer",
    period: "Mar 2025 – Jul 2025",
    summary:
      "Core engineer on an LLM agent platform, with direct client communication from the start.",
    handsOn: [
      "Core engineer on a multi-tenant enterprise AI assistant platform, working with a lead engineer and a team on agent routing, reliability, behaviour validation and integrations.",
    ],
    leadership: [
      "Took on project delivery and direct client communication from March 2025: client meetings, requirements clarification and progress reviews.",
    ],
  },
  {
    employer: "Eraviya",
    title: "Software Engineer",
    period: "Dec 2024 – Mar 2025",
    summary:
      "Python backends and database architecture, AI-powered question management and browser automation.",
    handsOn: [
      "Built backend features in Python, FastAPI, SQLAlchemy and PostgreSQL, including asset-depreciation management features and the supporting database architecture.",
      "Developed AI-powered question management: duplicate-question detection and question generation.",
      "Built browser automation and web scraping with Selenium and Docker, and handled technical troubleshooting.",
    ],
  },
  {
    employer: "Mslm",
    title: "Associate Project Manager",
    period: "Feb 2024 – Sep 2024",
    summary: "First people-management role: a team of four, hands-on throughout.",
    handsOn: [
      "Built asset tracking and lifecycle workflows across frontend and backend, including assignment and bulk CSV import, and improved database query performance.",
      "Implemented video processing in Go with FFmpeg, and migrated a JavaScript codebase to TypeScript.",
    ],
    leadership: [
      "Led a team of four while staying hands-on, with product planning and engineering coordination.",
    ],
  },
  {
    employer: "Mslm",
    title: "Software Engineer",
    period: "Jan 2022 – Jan 2024",
    summary:
      "Full-stack content and documentation products, including a custom rich-text editor built on top of Draft.js.",
    handsOn: [
      "Built a custom rich-text editor on top of Draft.js, with custom editing functionality, Markdown-related capabilities, multi-column layouts and code blocks.",
      "Developed full-stack content and documentation products in React, Redux, Material UI, Go and PostgreSQL: publishing, search, comments, reactions, saved content, dynamic navigation, structured content editing and administrative interfaces.",
      "Built reusable UI components, responsive frontends and backend API integrations.",
    ],
  },
];

/** Career progression, derived from the roles above. */
export const progression: readonly { when: string; what: string }[] = [
  { when: "Jan 2022", what: "Full-stack engineering" },
  { when: "Feb 2024", what: "First people-management role, a team of four" },
  { when: "Mar 2025", what: "Senior full-stack engineer with direct client communication" },
  { when: "Aug 2025", what: "Technical project manager leading engineers, QA and design" },
];

export const education: Education = {
  degree: "BS Computer Science",
  institution: "University of the Punjab",
  period: "2017 – 2021",
};
