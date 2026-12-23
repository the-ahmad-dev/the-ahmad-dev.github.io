import { AgentOrchestration } from "@/components/diagrams/AgentOrchestration";
import { TenantIsolation } from "@/components/diagrams/TenantIsolation";
import { WorkflowModel } from "@/components/diagrams/WorkflowModel";
import { Chip } from "@/components/ui/Chip";
import { Figure } from "@/components/ui/Figure";
import { TechList } from "@/components/ui/TechChip";
import type { FlagshipProject } from "@/content/types";
import { cn } from "@/lib/cn";
import { Contribution, Highlights } from "./ProjectParts";

function FlagshipFigure({ project, label }: { project: FlagshipProject; label: string }) {
  return (
    <Figure
      label={label}
      caption={project.figureCaption}
      className={cn(project.layout !== "band" && "self-center", "max-lg:order-first", project.layout === "text-right" && "lg:order-first")}
    >
      {project.figure === "agent" && <AgentOrchestration />}
      {project.figure === "tenant" && <TenantIsolation />}
      {project.figure === "workflow" && (
        <>
          <div className="max-md:hidden">
            <WorkflowModel variant="wide" />
          </div>
          <div className="md:hidden">
            <WorkflowModel variant="compact" />
          </div>
        </>
      )}
    </Figure>
  );
}

const LAYOUT: Record<FlagshipProject["layout"], string> = {
  "text-left": "lg:grid-cols-[5fr_6fr]",
  "text-right": "lg:grid-cols-[6fr_5fr]",
  band: "",
};

interface FlagshipCardProps {
  project: FlagshipProject;
  figureLabel: string;
  /** "home" shows three highlights; "work" shows all of them. */
  variant?: "home" | "work";
}

/** A major project: what it is, the engineering highlights and my contribution beside an illustration. */
export function FlagshipCard({ project, figureLabel, variant = "work" }: FlagshipCardProps) {
  const highlights = variant === "home" ? project.highlights.slice(0, 3) : project.highlights;
  const index = String(project.order).padStart(2, "0");

  const intro = (
    <>
      <p className="text-accent mb-3 font-mono text-[0.8125rem] leading-none font-medium tracking-[0.08em]">
        {index}
      </p>
      <h3 className="text-h3">{project.title}</h3>
      <p className="text-muted mt-2.5 text-[0.9375rem] leading-relaxed sm:text-base">{project.description}</p>
    </>
  );

  const meta = (
    <div className="grid gap-3">
      <div className="flex flex-wrap gap-2">
        <Chip tone="role">{project.role}</Chip>
      </div>
      <TechList items={project.technology} />
    </div>
  );

  return (
    <article
      aria-label={project.title}
      className={cn(
        "bg-surface border-line shadow-card grid grid-cols-1 gap-4 rounded-lg border p-4 sm:p-5 md:p-6 lg:gap-9",
        LAYOUT[project.layout],
      )}
    >
      {project.layout === "band" ? (
        <>
          <FlagshipFigure project={project} label={figureLabel} />
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1fr] lg:gap-10">
            <div className="grid content-start gap-4">
              <div>{intro}</div>
              <Contribution text={project.contribution} />
            </div>
            <div className="grid content-start gap-4">
              <Highlights items={highlights} />
              {meta}
            </div>
          </div>
        </>
      ) : (
        <>
          <div className="grid content-start gap-4">
            <div>{intro}</div>
            <Highlights items={highlights} />
            <Contribution text={project.contribution} />
            {meta}
          </div>
          <FlagshipFigure project={project} label={figureLabel} />
        </>
      )}
    </article>
  );
}
