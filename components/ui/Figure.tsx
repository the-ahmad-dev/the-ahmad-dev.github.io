import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { ScrollPlate } from "./ScrollPlate";

interface FigureProps {
  label: string;
  caption: string;
  className?: string;
  children: ReactNode;
}

/** Framed illustration with a mono "FIG." caption. */
export function Figure({ label, caption, className, children }: FigureProps) {
  return (
    <figure
      className={cn(
        "bg-sunken border-line-strong m-0 overflow-hidden rounded-lg border",
        className,
      )}
    >
      <ScrollPlate>{children}</ScrollPlate>
      <figcaption className="border-line text-subtle flex flex-wrap gap-x-3 gap-y-1 border-t px-4 py-3 font-mono text-[0.8125rem] leading-normal [overflow-wrap:anywhere]">
        <b className="text-accent font-medium tracking-[0.06em] whitespace-nowrap">{label}</b>
        <span className="min-w-0 flex-[1_1_14rem]">{caption}</span>
      </figcaption>
    </figure>
  );
}
