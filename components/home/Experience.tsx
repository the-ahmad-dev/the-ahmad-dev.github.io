import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { experience } from "@/content/home";

export function Experience() {
  const { education } = experience;
  return (
    <Section id="experience" labelledBy="experience-title">
      <Reveal>
        <SectionHeading id="experience-title" label={experience.label} title={experience.title} />
      </Reveal>
      <Reveal>
        <ol>
          {experience.entries.map((entry) => (
            <li
              key={`${entry.employer}-${entry.period}`}
              className="timeline-item"
              data-reveal
              data-current={entry.current ? "true" : "false"}
            >
              <time className="text-subtle pt-0.5 font-mono text-[0.8125rem] leading-relaxed tracking-[0.02em] tabular-nums">
                {entry.period}
              </time>
              <div>
                <h3 className="text-[1.1875rem] font-semibold tracking-tight">
                  {entry.title} <span className="text-muted font-normal">· {entry.employer}</span>
                </h3>
                <p className="text-muted mt-1.5 max-w-[44rem]">{entry.summary}</p>
              </div>
            </li>
          ))}
        </ol>
        <div className="border-line grid grid-cols-1 gap-1 border-t pt-6 md:grid-cols-[12.5rem_1fr] md:gap-8">
          <p className="text-label text-subtle pt-0.5">Education</p>
          <div>
            <h3 className="text-[1.1875rem] font-semibold tracking-tight">
              {education.degree}{" "}
              <span className="text-muted font-normal">· {education.institution}</span>
            </h3>
            <p className="text-muted mt-1 font-mono text-[0.8125rem]">{education.period}</p>
          </div>
        </div>
        <p className="mt-6">
          <TextLink href="/experience/">Full experience and responsibilities</TextLink>
        </p>
      </Reveal>
    </Section>
  );
}
