import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { technology } from "@/content/home";

/** Technology grouped by discipline: plain labels, no logos, no levels. */
export function TechnologyStack({ label = technology.label }: { label?: string }) {
  return (
    <Section id="technology" labelledBy="technology-title">
      <Reveal>
        <SectionHeading
          id="technology-title"
          label={label}
          title={technology.title}
          description={technology.description}
        />
      </Reveal>
      <Reveal>
        <div className="border-line border-t">
          {technology.groups.map((group, i) => (
            <div
              key={group.label}
              className="border-line grid grid-cols-1 items-baseline gap-3 border-b py-4 lg:grid-cols-[13rem_minmax(0,1fr)] lg:gap-x-8"
            >
              <h3 className="text-label text-subtle leading-normal">
                <span className="text-accent mr-2.5">0{i + 1}</span>
                {group.label}
              </h3>
              <ul aria-label={group.label} className="flex flex-wrap gap-x-2 gap-y-1.5">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="bg-surface border-line rounded-sm border px-2.5 py-[5px] font-mono text-sm leading-tight"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Reveal>
    </Section>
  );
}
