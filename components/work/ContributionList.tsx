import type { ProjectSummary } from "@/content/types";

const pad = (n: number) => String(n).padStart(2, "0");

/** One place for "what I did and who I worked with", across every project. */
export function ContributionList({ projects }: { projects: readonly ProjectSummary[] }) {
  return (
    <ol className="border-line border-b">
      {projects.map((p) => (
        <li
          key={p.slug}
          className="border-line grid grid-cols-[2.25rem_minmax(0,1fr)] gap-x-3 gap-y-1.5 border-t px-1 py-4 md:grid-cols-[3rem_minmax(0,1fr)_minmax(0,2fr)] md:gap-x-6"
        >
          <span className="text-accent pt-1 font-mono text-xs leading-none font-medium tracking-[0.08em]">
            {pad(p.order)}
          </span>
          <h3 className="text-[1.0625rem] leading-snug font-semibold tracking-tight">{p.title}</h3>
          <p className="text-muted col-start-2 text-[0.9375rem] leading-relaxed md:col-start-auto">
            {p.contribution}
          </p>
        </li>
      ))}
    </ol>
  );
}
