import { DisciplineSection } from "@/components/expertise/DisciplineSection";
import { TechnologyStack } from "@/components/home/TechnologyStack";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { disciplines, engineeringPractices } from "@/content/expertise";
import { pages } from "@/content/pages";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.expertise;

export const metadata = pageMetadata({
  title: page.metaTitle,
  description: page.description,
  path: page.path,
});

export default function ExpertisePage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page.title, page.path)} />
      <PageIntro label={page.label} title={page.title} lead={page.lead} />

      <Section id="disciplines" labelledBy="disciplines-title" className="border-t-0 pt-8 md:pt-10">
        <SectionHeading
          id="disciplines-title"
          label="01 / Disciplines"
          title="Six engineering disciplines"
        />
        <div>
          {disciplines.map((d, i) => (
            <Reveal key={d.title}>
              <DisciplineSection discipline={d} index={i} />
            </Reveal>
          ))}
        </div>
      </Section>

      <TechnologyStack label="02 / Technology" />

      <Section id="practices" labelledBy="practices-title">
        <Reveal>
          <SectionHeading
            id="practices-title"
            label="03 / Practices"
            title="Engineering practices"
            description="The habits that run through all six disciplines."
          />
        </Reveal>
        <Reveal>
          <ol className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
            {engineeringPractices.map((p, i) => (
              <li key={p.title} className="border-line-strong border-t pt-4">
                <span className="text-accent font-mono text-xs leading-none font-medium tracking-[0.08em]">
                  0{i + 1}
                </span>
                <h3 className="mt-3 text-[1.0625rem] leading-snug font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="text-muted mt-1.5 text-[0.9375rem] leading-relaxed">{p.body}</p>
              </li>
            ))}
          </ol>
        </Reveal>
      </Section>
    </>
  );
}
