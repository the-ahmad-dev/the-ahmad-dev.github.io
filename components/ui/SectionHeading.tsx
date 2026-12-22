import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface SectionHeadingProps {
  /** Mono label, for example "01 / Work". */
  label: string;
  title: ReactNode;
  description?: ReactNode;
  /** Heading id, used with aria-labelledby on the section. */
  id?: string;
  as?: "h1" | "h2";
  className?: string;
}

export function SectionHeading({
  label,
  title,
  description,
  id,
  as: Heading = "h2",
  className,
}: SectionHeadingProps) {
  return (
    <div className={cn("mb-head grid max-w-[60rem] gap-3.5", className)}>
      <p className="text-label text-subtle flex items-center gap-3">
        {label}
        <span aria-hidden="true" className="bg-line h-px max-w-56 flex-1" />
      </p>
      <Heading id={id} className={Heading === "h1" ? "text-h1" : "text-h2"}>
        {title}
      </Heading>
      {description ? (
        <p className="text-lead text-muted max-w-[44rem]">{description}</p>
      ) : null}
    </div>
  );
}
