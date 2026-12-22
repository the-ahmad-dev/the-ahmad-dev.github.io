import { Chip } from "@/components/ui/Chip";
import type { ProjectSummary } from "@/content/types";
import { cn } from "@/lib/cn";

const pad = (n: number) => String(n).padStart(2, "0");

type Variant = "home" | "work";

/** Featured project summaries: five cards in a 3 + 2 arrangement. Not interactive. */
export function FeaturedGrid({
  projects,
  variant = "home",
}: {
  projects: readonly ProjectSummary[];
  variant?: Variant;
}) {
  const compact = variant === "work";
  return (
    <ul aria-label="Featured projects" className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6">
      {projects.map((p, i) => (
        <li
          key={p.slug}
          className={cn(
            "bg-surface border-line hover:border-line-strong flex flex-col rounded-lg border transition-colors",
            compact ? "gap-2 p-4" : "gap-2.5 p-5",
            i < 3 ? "lg:col-span-2" : "lg:col-span-3",
            "sm:max-lg:last:col-span-2",
          )}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-accent font-mono text-xs leading-none font-medium tracking-[0.08em]">
              {pad(p.order)}
            </span>
            {compact ? <Chip tone="role">{p.role}</Chip> : null}
          </div>
          <h3 className={cn("leading-snug font-semibold tracking-tight", compact ? "text-base" : "text-lg")}>
            {p.title}
          </h3>
          <p className="text-muted text-[0.9375rem] leading-relaxed">
            {compact ? p.description : p.summary}
          </p>
          {compact ? null : (
            <div className="mt-auto flex flex-wrap gap-2 pt-1.5">
              <Chip tone="role">{p.role}</Chip>
            </div>
          )}
        </li>
      ))}
    </ul>
  );
}

/** Supporting projects as ruled rows. */
export function SupportingRows({
  projects,
  variant = "home",
}: {
  projects: readonly ProjectSummary[];
  variant?: Variant;
}) {
  return (
    <ul aria-label="Supporting projects" className="border-line mt-4 border-b">
      {projects.map((p) => (
        <li
          key={p.slug}
          className="border-line grid grid-cols-[2.25rem_minmax(0,1fr)] items-baseline gap-x-3 gap-y-1.5 border-t px-1 py-4 md:grid-cols-[3rem_minmax(0,1.2fr)_minmax(0,2fr)_auto] md:gap-x-4"
        >
          <span className="text-accent font-mono text-xs leading-none font-medium tracking-[0.08em]">
            {pad(p.order)}
          </span>
          <h3 className="text-[1.0625rem] font-semibold">{p.title}</h3>
          <p className="text-muted col-start-2 text-[0.9375rem] leading-normal md:col-start-auto">
            {variant === "work" ? p.description : p.summary}
          </p>
          <div className="col-start-2 mt-1 md:col-start-auto md:mt-0">
            <Chip tone="role">{p.role}</Chip>
          </div>
        </li>
      ))}
    </ul>
  );
}
