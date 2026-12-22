import { nav, site, socialLinks } from "@/content/site";
import { TextLink } from "@/components/ui/TextLink";
import { Container } from "./Container";

export function Footer() {
  return (
    <footer data-print="hide" className="border-line text-subtle border-t py-7 text-sm">
      <Container className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4">
        <p>
          {site.copyright} · {site.footerNote}
        </p>
        <ul className="flex flex-wrap gap-5">
          {nav.filter((n) => n.ready).map((item) => (
            <li key={item.href}>
              <TextLink href={item.href} tone="muted">
                {item.label}
              </TextLink>
            </li>
          ))}
          {socialLinks.map((link) => (
            <li key={link.href}>
              <TextLink href={link.href} tone="muted">
                {link.label}
              </TextLink>
            </li>
          ))}
          <li>
            <TextLink href={`mailto:${site.email}`} tone="muted">
              Email
            </TextLink>
          </li>
          <li>
            <TextLink href={site.phoneHref} tone="muted">
              Phone
            </TextLink>
          </li>
          <li>
            <TextLink href={site.whatsappHref} tone="muted">
              WhatsApp
            </TextLink>
          </li>
          <li>
            <TextLink href="#top" tone="muted">
              Back to top
            </TextLink>
          </li>
        </ul>
      </Container>
    </footer>
  );
}
