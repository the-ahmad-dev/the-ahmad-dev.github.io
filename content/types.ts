/** Typed models for public content. Only approved, public-safe text belongs in `content/`. */

export interface NavItem {
  label: string;
  href: string;
  /** Rendered only when the target exists. */
  ready: boolean;
}

export interface SocialLink {
  label: string;
  href: string;
}

export type ProjectTier = "flagship" | "featured" | "supporting";

/** A reviewed, anonymised project summary. Detailed per-project pages are not modelled. */
export interface ProjectSummary {
  slug: string;
  order: number;
  tier: ProjectTier;
  title: string;
  /** What the product does and the problem it addresses. */
  description: string;
  /** Concrete engineering challenges and decisions, written as short statements. */
  highlights: readonly string[];
  /** What I designed, built, directed or reviewed (first person); team work is named as team work. */
  contribution: string;
  role: string;
  technology?: readonly string[];
}

export type FlagshipLayout = "text-left" | "text-right" | "band";
export type FlagshipFigure = "agent" | "tenant" | "workflow";

export interface FlagshipProject extends ProjectSummary {
  tier: "flagship";
  technology: readonly string[];
  layout: FlagshipLayout;
  figure: FlagshipFigure;
  figureCaption: string;
}

/** One engineering discipline. The homepage uses `summary` and `highlights`; the Expertise page uses the rest. */
export interface Discipline {
  title: string;
  summary: string;
  highlights: readonly string[];
  description: string;
  /** The kinds of problem this discipline solves. */
  problems: readonly string[];
  practices: readonly string[];
  /** Decisions I make in this discipline. */
  decisions: readonly string[];
  technology: readonly string[];
  appliedIn: readonly string[];
}

export interface TechGroup {
  label: string;
  items: readonly string[];
}

export interface TitledText {
  title: string;
  body: string;
}

export interface Role {
  employer: string;
  title: string;
  /** Display period, for example "Aug 2025 – present". */
  period: string;
  /** One line, used on the homepage. */
  summary: string;
  current?: boolean;
  /** Hands-on engineering responsibilities. */
  handsOn: readonly string[];
  /** Technical leadership and delivery responsibilities. */
  leadership?: readonly string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
}
