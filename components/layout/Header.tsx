import Link from "next/link";
import { NavLinks } from "./NavLinks";
import { ButtonLink } from "@/components/ui/Button";
import { nav, site } from "@/content/site";
import { Container } from "./Container";
import { MobileNav } from "./MobileNav";
import { MotionToggle } from "./MotionToggle";
import { ThemeToggle } from "./ThemeToggle";

const CONTACT_HREF = "/#contact";

export function Header() {
  const items = nav.filter((item) => item.ready);

  return (
    <>
    <header
      id="top"
      data-print="hide"
      className="border-line sticky top-0 z-50 border-b backdrop-blur-sm"
      style={{ background: "var(--header-bg)", height: "var(--header-h)" }}
    >
      <Container className="flex h-full items-center gap-6">
        <Link
          href="/"
          aria-label={`${site.name} — home`}
          className="flex items-baseline gap-2.5 font-semibold tracking-tight no-underline"
        >
          {site.name}
          <small className="text-label text-subtle tracking-[0.04em] normal-case">
            / engineering
          </small>
        </Link>

        <nav aria-label="Primary" className="ml-auto flex items-center gap-1">
          <NavLinks items={items} />
          <MotionToggle />
          <ThemeToggle />
          <ButtonLink href={CONTACT_HREF} size="sm" className="max-md:hidden">
            Contact
          </ButtonLink>
          <MobileNav items={items} contactHref={CONTACT_HREF} />
        </nav>
      </Container>
    </header>
    {/* Without JavaScript the mobile menu cannot open, so list the pages in plain sight. */}
    <noscript>
      <nav aria-label="Primary (JavaScript off)" className="border-line border-b py-2 md:hidden">
        <Container>
          <ul className="flex flex-wrap gap-x-5 gap-y-1">
            {items.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="text-muted inline-block py-2 font-medium no-underline">
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={CONTACT_HREF} className="text-accent inline-block py-2 font-medium no-underline">
                Contact
              </Link>
            </li>
          </ul>
        </Container>
      </nav>
    </noscript>
    </>
  );
}
