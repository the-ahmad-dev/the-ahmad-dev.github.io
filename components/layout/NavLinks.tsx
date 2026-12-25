"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/content/types";
import { cn } from "@/lib/cn";

export function useIsActive() {
  const pathname = usePathname();
  return (href: string) => !href.includes("#") && pathname.startsWith(href);
}

/** Desktop navigation links with an active-page indicator. */
export function NavLinks({ items }: { items: readonly NavItem[] }) {
  const isActive = useIsActive();
  return (
    <>
      {items.map((item) => {
        const active = isActive(item.href);
        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "relative rounded-sm px-3 py-2 text-[0.9375rem] font-medium no-underline transition-colors max-md:hidden",
              "after:absolute after:inset-x-3 after:-bottom-[0.3rem] after:h-0.5 after:origin-left after:content-[''] after:transition-transform",
              active
                ? "text-fg after:bg-accent after:scale-x-100"
                : "text-muted hover:text-fg after:bg-line-strong after:scale-x-0 hover:after:scale-x-100 focus-visible:after:scale-x-100",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </>
  );
}
