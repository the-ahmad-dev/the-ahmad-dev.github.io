import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { expertise } from "@/content/home";

export function Expertise() {
  return (
    <Section id="expertise" labelledBy="expertise-title">
      <Reveal>
        <SectionHeading
          id="expertise-title"
          label={expertise.label}
          title={expertise.title}
          description={expertise.description}
        />
      </Reveal>
      <Reveal>
        <ul className="bg-line border-line grid grid-cols-1 gap-px overflow-hidden rounded-lg border md:grid-cols-2 lg:grid-cols-3">
          {expertise.areas.map((area, i) => (
            <li key={area.title} className="bg-surface flex flex-col gap-3 p-5 md:p-7">
              <span className="text-accent font-mono text-xs leading-none font-medium tracking-[0.08em]">
                0{i + 1}
              </span>
              <h3 className="text-xl leading-tight font-semibold tracking-tight">{area.title}</h3>
              <p className="text-muted text-[0.9375rem] leading-relaxed">{area.description}</p>
              <ul className="mt-auto grid gap-1.5 pt-2">
                {area.practices.map((practice) => (
                  <li key={practice} className="relative pl-4 text-[0.9375rem]">
                    <span aria-hidden="true" className="bg-accent absolute top-[0.7em] left-0 h-px w-1.5" />
                    {practice}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-6">
          <TextLink href="/expertise/">Full expertise and practices</TextLink>
        </p>
      </Reveal>
    </Section>
  );
}
