import { ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { isExternal, isProtocolLink } from "@/lib/links";

interface TextLinkProps {
  href: string;
  tone?: "accent" | "muted";
  className?: string;
  children: ReactNode;
}

const tones = {
  accent: "text-accent hover:text-accent-strong font-medium",
  muted: "text-muted hover:text-fg",
} as const;

/** Inline link. Underlined on hover; external links show an icon and open in a new tab. */
export function TextLink({ href, tone = "accent", className, children }: TextLinkProps) {
  const cls = cn(
    "group/link inline-flex items-center gap-1.5 no-underline hover:underline underline-offset-4",
    tones[tone],
    className,
  );

  if (isExternal(href)) {
    return (
      <a href={href} className={cls} target="_blank" rel="noopener noreferrer">
        {children}
        <ArrowUpRight aria-hidden="true" className="size-[15px] transition-transform duration-[180ms] ease-[var(--mo-ease-out)] group-hover/link:translate-x-px group-hover/link:-translate-y-px" strokeWidth={2} />
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
    );
  }
  if (isProtocolLink(href) || href.startsWith("#")) {
    return (
      <a href={href} className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
