import type { Discipline } from "@/content/types";
import { TechList } from "@/components/ui/TechChip";

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="relative pl-4 text-[0.9375rem]">
          <span aria-hidden="true" className="bg-accent absolute top-[0.7em] left-0 h-px w-1.5" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Label({ children }: { children: string }) {
  return <h4 className="text-label text-subtle mb-3">{children}</h4>;
}

/** One discipline: what it is, how I practise it, the tools, and where it applies. */
export function DisciplineSection({ discipline, index }: { discipline: Discipline; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const id = `discipline-${index + 1}`;
  return (
    <article
      aria-labelledby={id}
      className="border-line grid grid-cols-1 gap-6 border-t py-8 first:border-t-0 first:pt-0 lg:grid-cols-[5fr_7fr] lg:gap-14"
    >
      <div>
        <p className="text-accent mb-3 font-mono text-xs leading-none font-medium tracking-[0.08em]">
          {num}
        </p>
        <h3 id={id} className="text-h3">
          {discipline.title}
        </h3>
        <p className="text-muted mt-3 max-w-[34rem]">{discipline.description}</p>
      </div>
      <div className="grid grid-cols-1 gap-7 md:grid-cols-2">
        <div>
          <Label>Practices</Label>
          <Bullets items={discipline.practices} />
        </div>
        <div className="grid content-start gap-7">
          {discipline.technology.length > 0 ? (
            <div>
              <Label>Technology</Label>
              <TechList items={discipline.technology} label={`${discipline.title} technology`} />
            </div>
          ) : null}
          <div>
            <Label>Applied in</Label>
            <Bullets items={discipline.appliedIn} />
          </div>
        </div>
      </div>
    </article>
  );
}
