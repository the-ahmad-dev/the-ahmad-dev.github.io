import type { Education, Role } from "./types";

/** Career history, newest first. Titles and periods follow the approved chronology. */
export const roles: readonly Role[] = [
  {
    employer: "Kcube AI",
    title: "Technical Project Manager",
    period: "Aug 2025 – present",
    summary:
      "Leading a multidisciplinary engineering team while staying hands-on across architecture, infrastructure and code review.",
    current: true,
    leadership: [
      "Lead a multidisciplinary team of engineers, QA and design while continuing hands-on engineering across development, architecture, infrastructure and code review.",
      "Responsible for technical direction on my projects: technology stacks, system and database architecture, cloud providers, infrastructure and deployment strategy.",
      "Turn client requirements into delivery plans: analysis, clarification, feature breakdown, estimates, timelines and milestones; lead execution, demos and client communication.",
      "Run engineering quality: pull-request review and merge approval, QA-report review, defect prioritisation and release readiness.",
      "Define and review application and infrastructure security: authentication, authorisation, data isolation and cloud security configuration.",
      "Mentor, onboard and evaluate engineers; interview and recommend technical candidates.",
      "Encourage effective AI use across the team: AI-assisted development, automated testing and AI-assisted browser testing.",
    ],
    handsOn: [
      "Responsible for production on my projects: monitoring, incident response, critical fixes, maintenance and infrastructure cost.",
      "Separate background workloads from request-serving processes using serverless jobs and functions, and select suitable infrastructure resources.",
      "Hands-on work on the reliability of an LLM agent platform: intent routing, structured-output handling, safe tool execution, bounded conversation state and a layered behaviour-validation framework.",
      "Primary developer of a financial-data AI product: the accounting-platform connection lifecycle, authentication surface and much of the web frontend.",
      "Built the security foundation of a bilingual, white-label, multi-tenant product as technical lead and backend architect: database-enforced tenant isolation, rotating-session authentication and a contract-first API feeding generated web and mobile clients.",
      "Brought live, hand-built cloud environments under infrastructure as code, preserving their intended configurations.",
    ],
  },
  {
    employer: "Kcube AI",
    title: "Senior Full-Stack Engineer",
    period: "Mar 2025 – Jul 2025",
    summary:
      "Early work on an LLM agent platform, with direct client communication from the start.",
    handsOn: [
      "Contributed to the frontend, project setup and backend of an LLM agent platform.",
    ],
    leadership: [
      "Delivered features across the stack and took part in client meetings, requirements clarification and progress reviews, with direct client communication from the start.",
    ],
  },
  {
    employer: "Eraviya",
    title: "Software Engineer",
    period: "Dec 2024 – Mar 2025",
    summary:
      "Python backends and database architecture, including asset-depreciation management features; AI-powered question management; browser automation.",
    handsOn: [
      "Built backend features in Python, FastAPI, SQLAlchemy and PostgreSQL, including asset-depreciation management features and supporting database architecture.",
      "Developed AI-powered question management: duplicate-question detection and question generation.",
      "Built browser automation and web scraping with Selenium and Docker; handled technical troubleshooting.",
    ],
  },
  {
    employer: "Mslm",
    title: "Assistant Project Manager",
    period: "Feb 2024 – Sep 2024",
    summary: "First people-management role: a team of four, hands-on throughout.",
    leadership: [
      "First people-management role: led a team of four while staying hands-on, with product planning and engineering coordination.",
    ],
    handsOn: [
      "Built asset tracking and lifecycle workflows, including assignment and bulk CSV import, and improved database query performance.",
      "Worked on Go and FFmpeg video processing and led a JavaScript-to-TypeScript migration.",
    ],
  },
  {
    employer: "Mslm",
    title: "Software Engineer",
    period: "Jan 2022 – Jan 2024",
    summary:
      "Full-stack content and documentation products, including a custom rich-text editor built on top of Draft.js.",
    handsOn: [
      "Full-stack development of content and documentation products in React, Redux, Material UI, Go and PostgreSQL: publishing, search, comments, reactions, saved content, dynamic navigation, structured content editing and administrative interfaces.",
      "Built a custom rich-text editor on top of Draft.js, with custom editing functionality, Markdown-related capabilities, multi-column layouts and code blocks.",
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
