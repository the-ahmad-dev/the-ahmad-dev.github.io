import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { principles } from "@/content/home";

export function Principles() {
  return (
    <Section id="principles" labelledBy="principles-title">
      <Reveal>
        <SectionHeading id="principles-title" label={principles.label} title={principles.title} />
      </Reveal>
      <Reveal>
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
          {principles.items.map((item, i) => (
            <li key={item.title} className="border-line-strong border-t pt-4">
              <span className="text-accent font-mono text-xs leading-none font-medium tracking-[0.08em]">
                0{i + 1}
              </span>
              <h3 className="mt-3 text-[1.1875rem] leading-snug font-semibold tracking-tight">
                {item.title}
              </h3>
              <p className="text-muted mt-2 text-[0.9375rem] leading-relaxed">{item.body}</p>
            </li>
          ))}
        </ul>
        <p className="mt-8">
          <TextLink href="/about/">More about how I work</TextLink>
        </p>
      </Reveal>
    </Section>
  );
}
