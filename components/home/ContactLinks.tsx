import { ButtonLink } from "@/components/ui/Button";
import { site, socialLinks } from "@/content/site";

/** Email address and professional links, shared by the homepage and About page. */
export function ContactLinks() {
  return (
    <>
      <a
        href={`mailto:${site.email}`}
        className="text-accent hover:text-accent-strong border-accent-line hover:border-accent-strong mt-7 inline-block border-b pb-1 text-[clamp(1.25rem,0.6rem+3vw,2.5rem)] leading-tight font-semibold tracking-tight [overflow-wrap:anywhere] no-underline transition-colors"
      >
        {site.email}
      </a>
      <p className="mt-4">
        <a
          href={site.phoneHref}
          className="text-muted hover:text-accent-strong text-lg font-medium tracking-tight no-underline transition-colors"
        >
          {site.phone}
        </a>
      </p>
      <div className="mt-6 flex flex-wrap gap-3 max-sm:[&>a]:flex-1">
        {socialLinks.map((link) => (
          <ButtonLink key={link.href} href={link.href} variant="secondary">
            {link.label}
          </ButtonLink>
        ))}
      </div>
    </>
  );
}
