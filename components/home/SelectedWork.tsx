import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { TextLink } from "@/components/ui/TextLink";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { work } from "@/content/home";
import { featuredProjects, flagshipProjects, supportingProjects } from "@/content/projects";
import { FlagshipCard } from "./FlagshipCard";
import { FeaturedGrid, SupportingRows } from "./ProjectCards";

function SubHead({ children }: { children: string }) {
  return (
    <div className="mt-8 mb-4 flex items-baseline gap-4 md:mt-10">
      <h3 className="text-label text-subtle">{children}</h3>
      <span aria-hidden="true" className="bg-line h-px flex-1" />
    </div>
  );
}

export function SelectedWork() {
  return (
    <Section id="work" labelledBy="work-title" className="pt-9 md:pt-12">
      <Reveal>
        <SectionHeading id="work-title" label={work.label} title={work.title} description={work.description} />
      </Reveal>

      <div className="grid gap-4">
        {flagshipProjects.map((project) => (
          <Reveal key={project.slug}>
            <FlagshipCard project={project} figureLabel={`FIG. 0${project.order + 1}`} variant="home" />
          </Reveal>
        ))}
      </div>

      <SubHead>{work.moreLabel}</SubHead>
      <Reveal>
        <FeaturedGrid projects={featuredProjects} variant="home" />
      </Reveal>
      <Reveal>
        <SupportingRows projects={supportingProjects} />
        <p className="mt-6">
          <TextLink href="/work/">All projects and contributions</TextLink>
        </p>
      </Reveal>
    </Section>
  );
}
