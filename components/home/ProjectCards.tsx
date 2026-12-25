import { Chip } from "@/components/ui/Chip";
import type { ProjectSummary } from "@/content/types";
import { Contribution, Highlights } from "./ProjectParts";

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Featured projects: compact cards in a 3 + 2 arrangement. They are not links, so they carry no
 * hover treatment.
 */
export function FeaturedGrid({
  projects,
  variant = "work",
}: {
  projects: readonly ProjectSummary[];
  /** "home" omits the highlights; the Work page shows them. */
  variant?: "home" | "work";
}) {
  return (
    <ul
      aria-label="Featured projects"
      className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-6"
    >
      {projects.map((p, i) => (
        <li
          key={p.slug}
          className={`bg-surface border-line flex flex-col gap-3 rounded-lg border p-4 sm:p-5 ${
            i < 3 ? "lg:col-span-2" : "lg:col-span-3"
          } sm:max-lg:last:col-span-2`}
        >
          <div className="flex items-center justify-between gap-3">
            <span className="text-accent font-mono text-xs leading-none font-medium tracking-[0.08em]">
              {pad(p.order)}
            </span>
          </div>
          <div>
            <h3 className="text-lg leading-snug font-semibold tracking-tight">{p.title}</h3>
            <p className="text-muted mt-1.5 text-[0.9rem] leading-[1.5] sm:text-[0.9375rem]">{p.description}</p>
          </div>
          {variant === "work" ? <Highlights items={p.highlights} size="sm" /> : null}
          <Contribution text={p.contribution} className="mt-auto" />
          <div className="flex flex-wrap gap-2">
            <Chip tone="role">{p.role}</Chip>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Supporting projects as compact ruled rows: description and contribution side by side. */
export function SupportingRows({ projects }: { projects: readonly ProjectSummary[] }) {
  return (
    <ul aria-label="Supporting projects" className="border-line mt-4 border-b">
      {projects.map((p) => (
        <li
          key={p.slug}
          className="border-line grid grid-cols-[2.25rem_minmax(0,1fr)] items-start gap-x-3 gap-y-2 border-t px-1 py-4 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,1fr)] md:gap-x-6"
        >
          <span className="text-accent pt-1 font-mono text-xs leading-none font-medium tracking-[0.08em]">
            {pad(p.order)}
          </span>
          <div className="col-start-2 md:col-start-auto">
            <h3 className="text-[1.0625rem] leading-snug font-semibold tracking-tight">{p.title}</h3>
            <p className="text-muted mt-1 text-[0.9375rem] leading-relaxed">{p.description}</p>
          </div>
          <div className="col-start-2 md:col-start-auto">
            <p className="text-fg text-[0.9rem] leading-[1.5] sm:text-[0.9375rem]">{p.contribution}</p>
            <div className="mt-2.5">
              <Chip tone="role">{p.role}</Chip>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
}
