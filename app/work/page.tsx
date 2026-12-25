import { FlagshipCard } from "@/components/home/FlagshipCard";
import { FeaturedGrid, SupportingRows } from "@/components/home/ProjectCards";
import { Reveal } from "@/components/ui/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { pages } from "@/content/pages";
import { featuredProjects, flagshipProjects, supportingProjects } from "@/content/projects";
import { JsonLd } from "@/components/seo/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.work;

export const metadata = pageMetadata({
  title: page.metaTitle,
  description: page.description,
  path: page.path,
});

export default function WorkPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd(page.title, page.path)} />
      <PageIntro label={page.label} title={page.title} lead={page.lead} />

      <Section id="major" labelledBy="major-title" className="border-t-0 pt-8 md:pt-10">
        <SectionHeading
          id="major-title"
          label="01 / Major projects"
          title="Three projects that show how I work"
          description="An AI agent platform, a multi-tenant platform and a workforce system, each with the illustration that explains it."
        />
        <div className="grid gap-4">
          {flagshipProjects.map((project) => (
            <Reveal key={project.slug}>
              <FlagshipCard project={project} figureLabel={`FIG. 0${project.order}`} />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="featured" labelledBy="featured-title">
        <Reveal>
          <SectionHeading
            id="featured-title"
            label="02 / More projects"
            title="Leadership, delivery and infrastructure"
            description="Projects where my role ranged from hands-on builder to technical lead."
          />
        </Reveal>
        <Reveal>
          <FeaturedGrid projects={featuredProjects} />
        </Reveal>
      </Section>

      <Section id="supporting" labelledBy="supporting-title">
        <Reveal>
          <SectionHeading id="supporting-title" label="03 / Smaller projects" title="Built end to end" />
        </Reveal>
        <Reveal>
          <SupportingRows projects={supportingProjects} />
          <p className="text-subtle mt-6 text-sm">{page.note}</p>
        </Reveal>
      </Section>
    </>
  );
}
