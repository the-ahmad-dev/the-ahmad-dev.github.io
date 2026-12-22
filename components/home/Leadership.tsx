import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { leadership } from "@/content/home";

export function Leadership() {
  return (
    <Section id="leadership" labelledBy="leadership-title">
      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <Reveal className="lg:sticky lg:top-[calc(var(--header-h)+1.5rem)]">
          <p className="text-label text-subtle mb-4">{leadership.label}</p>
          <h2 id="leadership-title" className="text-h2">
            {leadership.title}
          </h2>
          <p className="text-muted mt-4 text-lg">{leadership.statement}</p>
        </Reveal>
        <Reveal>
          <ol>
            {leadership.items.map((item, i) => (
              <li
                key={item.title}
                className="border-line grid grid-cols-[2.75rem_1fr] gap-4 border-t py-4 last:border-b"
              >
                <span className="text-accent pt-1 font-mono text-xs font-medium tracking-[0.08em]">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                  <p className="text-muted mt-1">{item.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </Section>
  );
}
