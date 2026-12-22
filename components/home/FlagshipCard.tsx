import { AgentOrchestration } from "@/components/diagrams/AgentOrchestration";
import { TenantIsolation } from "@/components/diagrams/TenantIsolation";
import { WorkflowModel } from "@/components/diagrams/WorkflowModel";
import { Chip } from "@/components/ui/Chip";
import { Figure } from "@/components/ui/Figure";
import { TechList } from "@/components/ui/TechChip";
import type { FlagshipProject } from "@/content/types";
import { cn } from "@/lib/cn";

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
  /** "home" shows description and contribution together; "work" shows the description only. */
  variant?: "home" | "work";
}

export function FlagshipCard({ project, figureLabel, variant = "home" }: FlagshipCardProps) {
  const index = String(project.order).padStart(2, "0");

  const heading = (
    <>
      <p className="text-accent mb-3.5 font-mono text-[0.8125rem] leading-none font-medium tracking-[0.08em]">
        {index} · FLAGSHIP
      </p>
      <h3 className="text-h3">{project.title}</h3>
      <p className="text-muted mt-3 text-base">
        {variant === "work" ? project.description : project.summary}
      </p>
    </>
  );

  const meta = (
    <>
      <div className="flex flex-wrap gap-2">
        <Chip tone="role">{project.role}</Chip>
      </div>
      <TechList items={project.technology} />
    </>
  );

  return (
    <article
      className={cn(
        "bg-surface border-line shadow-card grid grid-cols-1 gap-5 rounded-lg border p-5 transition-colors md:p-7 lg:gap-10",
        "hover:border-line-strong",
        LAYOUT[project.layout],
      )}
    >
      {project.layout === "band" ? (
        <>
          <FlagshipFigure project={project} label={figureLabel} />
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[7fr_5fr] lg:gap-12">
            <div>{heading}</div>
            <div className="grid grid-cols-1 content-start gap-4">{meta}</div>
          </div>
        </>
      ) : (
        <>
          <div>
            {heading}
            <div className="mt-4 grid grid-cols-1 gap-4">{meta}</div>
          </div>
          <FlagshipFigure project={project} label={figureLabel} />
        </>
      )}
    </article>
  );
}
