import type { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/cn";

interface SectionProps {
  id: string;
  /** id of the heading inside the section. */
  labelledBy: string;
  className?: string;
  children: ReactNode;
}

/** Consistent homepage section: anchor id, vertical rhythm and a hairline divider. */
export function Section({ id, labelledBy, className, children }: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className={cn("py-section border-line border-t", className)}
    >
      <Container>{children}</Container>
    </section>
  );
}
