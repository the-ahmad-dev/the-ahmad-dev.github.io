import { ContactLinks } from "@/components/home/ContactLinks";
import { JsonLd } from "@/components/seo/JsonLd";
import { PageIntro } from "@/components/ui/PageIntro";
import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { leadership } from "@/content/home";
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

      <Section id="approach" labelledBy="approach-title">
        <Reveal>
          <SectionHeading id="approach-title" label="02 / Approach" title={about.principlesLabel} />
        </Reveal>
        <Reveal>
          <ul className="grid grid-cols-1 gap-x-8 gap-y-5 sm:grid-cols-2 lg:grid-cols-4">
            {about.workingPrinciples.map((item, i) => (
              <li key={item} className="border-line-strong border-t pt-3.5">
                <span className="text-accent font-mono text-xs leading-none font-medium tracking-[0.08em]">
                  0{i + 1}
                </span>
                <p className="mt-2.5 text-[1.0625rem] leading-snug font-semibold tracking-tight">
                  {item}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section id="ai-assisted" labelledBy="ai-title">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Reveal>
            <p className="text-label text-subtle mb-4">03 / AI</p>
            <h2 id="ai-title" className="text-h2">
              AI-assisted, engineering-led.
            </h2>
          </Reveal>
          <Reveal>
            <p className="text-muted max-w-[44rem] text-lg leading-relaxed">{about.aiAssisted}</p>
          </Reveal>
        </div>
      </Section>

      <Section id="leadership" labelledBy="leadership-title">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[5fr_7fr] lg:gap-16">
          <Reveal>
            <p className="text-label text-subtle mb-4">04 / Leadership</p>
            <h2 id="leadership-title" className="text-h2">
              Approach to leadership.
            </h2>
            <p className="text-muted mt-4 text-lg">{about.leadershipApproach}</p>
          </Reveal>
          <Reveal>
            <ol>
              {leadership.items.map((item, i) => (
                <li
                  key={item.title}
                  className="border-line grid grid-cols-[2.75rem_1fr] gap-4 border-t py-4 last:border-b"
                >
                  <span className="text-accent pt-1 font-mono text-xs font-medium tracking-[0.08em]">
                    0{i + 1}
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold tracking-tight">{item.title}</h3>
                    <p className="text-muted mt-1">{item.body}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </Section>

      <Section id="education" labelledBy="education-title">
        <Reveal>
          <SectionHeading id="education-title" label="05 / Education" title="Education" />
          <p className="text-[1.1875rem] font-semibold tracking-tight">
            {education.degree}{" "}
            <span className="text-muted font-normal">· {education.institution}</span>
          </p>
          <p className="text-muted mt-1 font-mono text-[0.8125rem]">{education.period}</p>
        </Reveal>
      </Section>

      <Section id="contact" labelledBy="contact-title">
        <Reveal>
          <p className="text-label text-subtle mb-4">06 / Contact</p>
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
