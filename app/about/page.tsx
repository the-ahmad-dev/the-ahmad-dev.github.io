import { ContactLinks } from "@/components/home/ContactLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { about } from "@/content/about";
import { education } from "@/content/experience";
import { pages } from "@/content/pages";
import { aboutJsonLd, breadcrumbJsonLd } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";

const page = pages.about;

export const metadata = pageMetadata({
  title: page.metaTitle,
  description: page.description,
  path: page.path,
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={aboutJsonLd()} />
      <JsonLd data={breadcrumbJsonLd(page.title, page.path)} />
      <PageIntro label={page.label} title={page.title} lead={page.lead} />

      <Section id="background" labelledBy="background-title" className="border-t-0 pt-8 md:pt-10">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Reveal>
            <p className="text-label text-subtle mb-4">01 / Background</p>
            <h2 id="background-title" className="text-h2">
              Where AI and backend engineering meet.
            </h2>
          </Reveal>
          <Reveal className="grid max-w-[44rem] gap-5">
            {about.background.map((paragraph) => (
              <p key={paragraph} className="text-muted text-lg leading-relaxed">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </Section>

      <Section id="capabilities" labelledBy="capabilities-title">
        <Reveal>
          <SectionHeading id="capabilities-title" label="02 / Capabilities" title={about.capabilitiesLabel} />
        </Reveal>
        <Reveal>
          <ul className="grid grid-cols-1 gap-x-10 gap-y-7 md:grid-cols-2 lg:grid-cols-3">
            {about.capabilities.map((item, i) => (
              <li key={item.title} className="border-line-strong border-t pt-4">
                <span className="text-accent font-mono text-xs leading-none font-medium tracking-[0.08em]">
                  0{i + 1}
                </span>
                <h3 className="mt-2.5 text-[1.0625rem] leading-snug font-semibold tracking-tight">
                  {item.title}
                </h3>
                <p className="text-muted mt-1.5 text-[0.9375rem] leading-relaxed">{item.body}</p>
              </li>
            ))}
          </ul>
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

      <Section id="contact" labelledBy="contact-title">
        <Reveal>
          <p className="text-label text-subtle mb-4">04 / Contact</p>
          <h2 id="contact-title" className="text-h1 max-w-[16ch]">
            Get in touch.
          </h2>
          <p className="text-lead text-muted mt-4 max-w-xl">
            Feel free to reach me by email or phone. {about.location}
          </p>
          <ContactLinks />
        </Reveal>
      </Section>
    </>
  );
}
