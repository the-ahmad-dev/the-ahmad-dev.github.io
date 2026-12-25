import { DisciplineMap } from "@/components/expertise/DisciplineMap";
import { DisciplineSection } from "@/components/expertise/DisciplineSection";
import { TechnologyStack } from "@/components/home/TechnologyStack";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { disciplines } from "@/content/expertise";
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

      <Section id="overview" labelledBy="overview-title" className="border-t-0 pt-6 md:pt-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-[4fr_8fr] lg:gap-12">
            <div>
              <p className="text-label text-subtle mb-3">01 / How it fits together</p>
              <h2 id="overview-title" className="text-h3">
                One practice, six disciplines.
              </h2>
            </div>
            <div>
              <p className="text-muted max-w-[44rem] text-[1.0625rem] leading-relaxed">
                A project starts with requirements and architecture, then the data model and
                backend, AI where the product needs it, the interface, and the cloud it runs on.
                Leadership runs through all of it: I make the technical decisions and answer for
                delivery.
              </p>
              <div className="mt-6 max-md:hidden">
                <DisciplineMap titles={disciplines.map((d) => d.title)} />
              </div>
              <ol aria-label="Disciplines" className="mt-5 flex flex-wrap gap-2 md:hidden">
                {disciplines.map((d, i) => (
                  <li key={d.title}>
                    <a
                      href={`#discipline-${i + 1}`}
                      className="border-line text-muted hover:border-accent-line hover:text-fg hover:bg-accent-soft inline-flex items-center gap-2 rounded-sm border px-3 py-2 text-sm no-underline transition-colors"
                    >
                      <span className="text-accent font-mono text-xs">0{i + 1}</span>
                      {d.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </Reveal>
      </Section>

      <Section id="disciplines" labelledBy="disciplines-title" >
        <SectionHeading
          id="disciplines-title"
          label="02 / Disciplines"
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

      <TechnologyStack label="03 / Technology" />
    </>
  );
}
