import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import { HeroStack } from "@/components/diagrams/HeroStack";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { hero } from "@/content/home";

/** The tagline's final word is set in the accent colour. */
function Tagline({ text }: { text: string }) {
  const words = text.split(" ");
  const last = words.pop() ?? "";
  return (
    <>
      {words.join(" ")} <em className="text-accent not-italic">{last}</em>
    </>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="hero-grid pt-6 pb-8 md:pt-12 md:pb-14">
      <Container className="relative grid grid-cols-1 items-center gap-6 sm:gap-8 lg:grid-cols-[6fr_5fr] lg:gap-12">
        <div>
          <p className="text-label text-subtle hero-in mb-4 flex items-center gap-3" style={{ "--d": 0 } as React.CSSProperties}>
            <span aria-hidden="true" className="bg-accent h-px w-7" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="hero-in grid gap-1.5" style={{ "--d": 1 } as React.CSSProperties}>
            <span className="text-name">{hero.name}</span>{" "}
            <span className="text-tag">
              <Tagline text={hero.tagline} />
            </span>
          </h1>
          <p
            className="text-muted hero-in mt-5 max-w-[32rem] text-lg leading-relaxed"
            style={{ "--d": 2 } as React.CSSProperties}
          >
            {hero.intro}
          </p>
          <div className="hero-in mt-6 flex flex-wrap gap-3 max-sm:[&>a]:w-full" style={{ "--d": 3 } as React.CSSProperties}>
            <ButtonLink href="#work" arrow>
              View selected work
            </ButtonLink>
            <ButtonLink href="#contact" variant="secondary">
              Get in touch
            </ButtonLink>
          </div>
          <p className="text-label text-subtle hero-in mt-5" style={{ "--d": 4 } as React.CSSProperties}>
            {hero.caption}
          </p>
        </div>

        <figure className="hero-in m-0 mx-auto w-full max-w-[280px] sm:max-w-[450px]" style={{ "--d": 2 } as React.CSSProperties}>
          <HeroStack />
          <nav aria-label="Explore the four layers on the Expertise page" className="mt-2">
            <ul className="mx-auto grid gap-x-3 gap-y-0.5 sm:grid-cols-2">
              {hero.legend.map((item, i) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="group text-muted hover:text-fg flex items-center gap-2.5 rounded-sm py-1.5 text-[0.875rem] no-underline transition-colors"
                  >
                    <span className="text-accent min-w-6 font-mono text-[0.7rem] font-medium tracking-[0.06em]">
                      0{i + 1}
                    </span>
                    <span className="group-hover:border-accent-line border-b border-transparent transition-colors">
                      {item.label}
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="text-accent size-3.5 -translate-x-0.5 opacity-50 transition group-hover:translate-x-0 group-hover:opacity-100 group-focus-visible:translate-x-0 group-focus-visible:opacity-100"
                      strokeWidth={2}
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <figcaption className="sr-only">
            Fig. 1. Conceptual stack: architecture spans every layer, and technical leadership
            directs the whole.
          </figcaption>
        </figure>
      </Container>
    </section>
  );
}
