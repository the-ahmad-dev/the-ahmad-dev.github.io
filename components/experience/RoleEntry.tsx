import type { Role } from "@/content/types";

function Group({ title, items }: { title: string; items: readonly string[] }) {
  return (
    <div className="mt-5 first:mt-4">
      <h4 className="text-label text-subtle mb-2.5">{title}</h4>
      <ul className="grid gap-2">
        {items.map((item) => (
          <li key={item} className="text-muted relative max-w-[46rem] pl-4 text-[0.9375rem] leading-relaxed">
            <span aria-hidden="true" className="bg-accent absolute top-[0.7em] left-0 h-px w-1.5" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** One role on the timeline, with hands-on engineering and leadership responsibilities kept apart. */
export function RoleEntry({ role }: { role: Role }) {
  return (
    <li className="timeline-item" data-reveal data-current={role.current ? "true" : "false"}>
      <time className="text-subtle pt-0.5 font-mono text-[0.8125rem] leading-relaxed tracking-[0.02em] tabular-nums">
        {role.period}
      </time>
      <div>
        <h3 className="text-[1.1875rem] font-semibold tracking-tight">
          {role.title} <span className="text-muted font-normal">· {role.employer}</span>
        </h3>
        <p className="text-fg mt-1.5 max-w-[46rem] leading-relaxed">{role.summary}</p>
        {role.handsOn.length > 0 ? <Group title="Engineering" items={role.handsOn} /> : null}
        {role.leadership && role.leadership.length > 0 ? (
          <Group title="Technical leadership and delivery" items={role.leadership} />
        ) : null}
      </div>
    </li>
  );
}
