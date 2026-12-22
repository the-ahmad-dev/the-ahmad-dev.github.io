import { FlagshipCard } from "@/components/home/FlagshipCard";
import { FeaturedGrid, SupportingRows } from "@/components/home/ProjectCards";
import { Reveal } from "@/components/ui/Reveal";
import { PageIntro } from "@/components/ui/PageIntro";
import { ContributionList } from "@/components/work/ContributionList";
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

      <Section id="flagship" labelledBy="flagship-title" className="border-t-0 pt-8 md:pt-10">
        <SectionHeading
          id="flagship-title"
          label="01 / Flagship"
          title="Flagship projects"
          description="Three projects shown with the illustration that explains each one."
        />
        <div className="grid gap-4">
          {flagshipProjects.map((project) => (
            <Reveal key={project.slug}>
              <FlagshipCard project={project} figureLabel={`FIG. 0${project.order}`} variant="work" />
            </Reveal>
          ))}
        </div>
      </Section>

      <Section id="featured" labelledBy="featured-title">
        <Reveal>
          <SectionHeading id="featured-title" label="02 / Featured" title="Featured projects" />
        </Reveal>
        <Reveal>
          <FeaturedGrid projects={featuredProjects} variant="work" />
        </Reveal>
      </Section>

      <Section id="supporting" labelledBy="supporting-title">
        <Reveal>
          <SectionHeading id="supporting-title" label="03 / Supporting" title="Supporting projects" />
        </Reveal>
        <Reveal>
          <SupportingRows projects={supportingProjects} variant="work" />
        </Reveal>
      </Section>

      <Section id="contribution" labelledBy="contribution-title">
        <Reveal>
          <SectionHeading
            id="contribution-title"
            label="04 / Contribution"
            title="My contribution"
            description="What I did on each project, and who I worked with."
          />
        </Reveal>
        <Reveal>
          <ContributionList projects={[...flagshipProjects, ...featuredProjects, ...supportingProjects]} />
          <p className="text-subtle mt-6 text-sm">{page.note}</p>
        </Reveal>
      </Section>
    </>
  );
}
