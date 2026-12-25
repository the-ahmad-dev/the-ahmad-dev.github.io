import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Small mono label above a block of project detail. */
export function PartLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <h4 className={cn("text-label text-subtle mb-1", className)}>{children}</h4>;
}

/** Engineering highlights: short statements, each with a dash marker. */
export function Highlights({
  items,
  className,
  size = "base",
}: {
  items: readonly string[];
  className?: string;
  size?: "base" | "sm";
}) {
  if (items.length === 0) return null;
  return (
    <div className={className}>
      <PartLabel>Engineering highlights</PartLabel>
      <ul className="grid gap-1.5">
        {items.map((item) => (
          <li
            key={item}
            className={cn(
              "text-muted relative pl-4 leading-[1.55]",
              size === "sm" ? "text-[0.9rem] sm:text-[0.9375rem]" : "text-[0.9rem] sm:text-[0.9375rem] md:text-base",
            )}
          >
            <span aria-hidden="true" className="bg-accent absolute top-[0.72em] left-0 h-px w-1.5" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

/** What I personally contributed. Text colour is stronger than the description to set it apart. */
export function Contribution({ text, className }: { text: string; className?: string }) {
  return (
    <div className={className}>
      <PartLabel>My contribution</PartLabel>
      <p className="text-fg text-[0.9rem] leading-[1.5] sm:text-[0.9375rem] md:text-base">{text}</p>
    </div>
  );
}
