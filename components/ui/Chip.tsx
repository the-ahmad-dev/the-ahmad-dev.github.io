import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ChipProps {
  /** "role" marks a contribution or role label; "neutral" is a plain label. */
  tone?: "role" | "neutral";
  className?: string;
  children: ReactNode;
}

export function Chip({ tone = "neutral", className, children }: ChipProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-sm border px-[9px] py-1.5 font-mono text-[0.8125rem] leading-none font-medium tracking-[0.02em] max-w-full whitespace-nowrap max-sm:leading-snug max-sm:whitespace-normal",
        tone === "role"
          ? "border-accent-line bg-accent-soft text-accent"
          : "border-line text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
