export const about = {
  background: [
    "My work combines hands-on engineering — development, architecture, debugging, infrastructure, deployments, code review — with leading a multidisciplinary team.",
    "Most of my recent work sits where AI and backend engineering meet: multi-tenant products whose data must stay correctly separated, with LLM features that must behave reliably. I enforce important rules in the database and in tests — tenant isolation inside PostgreSQL, rotating-session authentication, permission models enforced by tests — and I prefer AI designs where the model recommends and people decide.",
    "I work directly with international clients and take projects from requirements through to production: estimates, architecture, infrastructure, deployment and incident response.",
  ],
  principlesLabel: "How I work",
  workingPrinciples: [
    "Engineering first",
    "Rules in the right place",
    "Conventions enforced by tests and lint",
    "Write it down",
    "AI recommends, people decide",
    "Root causes over patches",
    "Clear scope and estimates",
    "AI-assisted, engineering-led",
  ],
  aiAssisted:
    "I integrate AI into my engineering workflow to accelerate implementation, explore solutions and strengthen verification. Architecture, technical decisions, code quality and validation remain engineering responsibilities. I also help teams adopt AI-assisted development, automated testing and browser-based verification as part of their everyday engineering practices.",
  leadershipApproach:
    "I lead by staying close to the work. I am responsible for technical direction across my projects, and I make those decisions by understanding the code, the infrastructure and the trade-offs.",
  location: "Based in Lahore, Pakistan.",
} as const;
