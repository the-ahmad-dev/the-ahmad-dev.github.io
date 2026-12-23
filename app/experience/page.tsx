import { RoleEntry } from "@/components/experience/RoleEntry";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { education, progression, roles } from "@/content/experience";
import { pages } from "@/content/pages";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.experience;

export const metadata = pageMetadata({
  title: page.metaTitle,
  description: page.description,
  path: page.path,
});

export default function ExperiencePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page.title, page.path)} />
      <PageIntro label={page.label} title={page.title} lead={page.lead} />

      <Section id="progression" labelledBy="progression-title" className="border-t-0 pt-8 md:pt-10">
        <Reveal>
          <SectionHeading id="progression-title" label="01 / Progression" title="How the role has grown" />
        </Reveal>
        <Reveal>
          <ol data-reveal className="prog grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
            {progression.map((step, i) => (
              <li
                key={step.when}
                className="border-line-strong border-t pt-4"
                style={{ "--i": i } as React.CSSProperties}
              >
                <span className="text-accent font-mono text-xs leading-none font-medium tracking-[0.08em]">
                  {step.when}
                </span>
                <p className="mt-3 text-[1.0625rem] leading-snug font-semibold tracking-tight">
                  {step.what}
                </p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section id="roles" labelledBy="roles-title">
        <Reveal>
          <SectionHeading
            id="roles-title"
            label="02 / Roles"
            title="Roles and responsibilities"
            description="Engineering comes first for each role; leadership and delivery responsibilities follow."
          />
        </Reveal>
        <Reveal>
          <ol>
            {roles.map((role) => (
              <RoleEntry key={`${role.employer}-${role.period}`} role={role} />
            ))}
          </ol>
        </Reveal>
      </Section>

      <Section id="education" labelledBy="education-title">
        <Reveal>
          <SectionHeading id="education-title" label="03 / Education" title="Education" />
          <p className="text-[1.1875rem] font-semibold tracking-tight">
            {education.degree}{" "}
            <span className="text-muted font-normal">· {education.institution}</span>
          </p>
          <p className="text-muted mt-1 font-mono text-[0.8125rem]">{education.period}</p>
        </Reveal>
      </Section>
    </>
  );
}
