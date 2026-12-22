import { Container } from "@/components/layout/Container";
import { SectionHeading } from "./SectionHeading";

interface PageIntroProps {
  label: string;
  title: string;
  lead: string;
}

/** Top of every secondary page: mono label, the page's single h1 and a short lead. */
export function PageIntro({ label, title, lead }: PageIntroProps) {
  return (
    <section aria-labelledby="page-title" className="hero-grid pt-8 pb-2 md:pt-12">
      <Container className="relative">
        <SectionHeading id="page-title" as="h1" label={label} title={title} description={lead} />
      </Container>
    </section>
  );
}
