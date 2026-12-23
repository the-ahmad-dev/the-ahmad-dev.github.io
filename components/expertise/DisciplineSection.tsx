import { TechList } from "@/components/ui/TechChip";
import type { Discipline } from "@/content/types";

function Bullets({ items }: { items: readonly string[] }) {
  return (
    <ul className="grid gap-2">
      {items.map((item) => (
        <li key={item} className="relative pl-4 text-[0.9375rem] leading-relaxed">
          <span aria-hidden="true" className="bg-accent absolute top-[0.72em] left-0 h-px w-1.5" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Label({ children }: { children: string }) {
  return <h4 className="text-label text-subtle mb-3">{children}</h4>;
}

/** One discipline: the problems it solves, the practices, the decisions I make and the tools. */
export function DisciplineSection({ discipline, index }: { discipline: Discipline; index: number }) {
  const num = String(index + 1).padStart(2, "0");
  const id = `discipline-${index + 1}`;
  return (
    <article
      aria-labelledby={id}
      className="border-line grid grid-cols-1 gap-6 border-t py-8 first:border-t-0 first:pt-0 lg:grid-cols-[4fr_8fr] lg:gap-12"
    >
      <div>
        <p className="text-accent mb-3 font-mono text-xs leading-none font-medium tracking-[0.08em]">
          {num}
        </p>
        <h3 id={id} className="text-h3 scroll-mt-24">
          {discipline.title}
        </h3>
        <p className="text-muted mt-3 max-w-[34rem]">{discipline.description}</p>
        {discipline.technology.length > 0 ? (
          <TechList
            items={discipline.technology}
            label={`${discipline.title} technology`}
            className="mt-4"
          />
        ) : null}
        <p className="text-subtle mt-4 text-sm leading-relaxed">
          <span className="text-label mr-2">Applied in</span>
          {discipline.appliedIn.join(" · ")}
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3 md:gap-7">
        <div>
          <Label>Problems I solve</Label>
          <Bullets items={discipline.problems} />
        </div>
        <div>
          <Label>How I work</Label>
          <Bullets items={discipline.practices} />
        </div>
        <div>
          <Label>Decisions I make</Label>
          <Bullets items={discipline.decisions} />
        </div>
      </div>
    </article>
  );
}
