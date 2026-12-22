import { Contact } from "@/components/home/Contact";
import { Experience } from "@/components/home/Experience";
import { Expertise } from "@/components/home/Expertise";
import { Hero } from "@/components/home/Hero";
import { Leadership } from "@/components/home/Leadership";
import { Principles } from "@/components/home/Principles";
import { SelectedWork } from "@/components/home/SelectedWork";
import { TechnologyStack } from "@/components/home/TechnologyStack";
import { site } from "@/content/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { pageMetadata } from "@/lib/metadata";
import { homeJsonLd } from "@/lib/jsonld";

export const metadata = pageMetadata({
  title: "Ahmad Ali — Senior Software Engineer, AI Engineering & System Architecture",
  description: site.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Hero />
      <SelectedWork />
      <Expertise />
      <TechnologyStack />
      <Leadership />
      <Experience />
      <Principles />
      <Contact />
    </>
  );
}
