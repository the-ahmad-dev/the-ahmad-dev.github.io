import { Reveal } from "@/components/ui/Reveal";
import { Section } from "@/components/ui/Section";
import { contact } from "@/content/home";
import { ContactLinks } from "./ContactLinks";

export function Contact() {
  return (
    <Section id="contact" labelledBy="contact-title">
      <Reveal>
        <p className="text-label text-subtle mb-4">{contact.label}</p>
        <h2 id="contact-title" className="text-h1 max-w-[16ch]">
          {contact.title}
        </h2>
        <p className="text-lead text-muted mt-4 max-w-xl">{contact.lead}</p>
        <ContactLinks />
      </Reveal>
    </Section>
  );
}
