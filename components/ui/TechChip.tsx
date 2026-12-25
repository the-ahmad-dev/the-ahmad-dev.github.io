import { cn } from "@/lib/cn";

/** One technology label: plain text, no logo, no level. */
export function TechChip({ children }: { children: string }) {
  return (
    <li className="border-line text-muted rounded-sm border px-2 py-1 font-mono text-[0.8125rem] leading-[1.3]">
      {children}
    </li>
  );
}

interface TechListProps {
  items: readonly string[];
  /** Accessible name for the list. */
  label?: string;
  className?: string;
}

export function TechList({ items, label = "Technology", className }: TechListProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-1.5", className)}>
      {items.map((item) => (
        <TechChip key={item}>{item}</TechChip>
      ))}
    </ul>
  );
}
