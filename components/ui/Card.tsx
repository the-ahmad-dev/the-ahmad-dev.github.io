import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/cn";

interface CardProps {
  as?: ElementType;
  className?: string;
  children: ReactNode;
}

/** Surface container: border first, soft shadow second. Not interactive by itself. */
export function Card({ as: Tag = "div", className, children }: CardProps) {
  return (
    <Tag
      className={cn(
        "bg-surface border-line shadow-card rounded-lg border p-5 md:p-6",
        className,
      )}
    >
      {children}
    </Tag>
  );
}
