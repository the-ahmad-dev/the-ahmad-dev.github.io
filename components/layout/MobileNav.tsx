"use client";

import { AnimatePresence, m } from "motion/react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/types";
import { useIsActive } from "./NavLinks";
import { cn } from "@/lib/cn";

interface MobileNavProps {
  items: readonly NavItem[];
  contactHref: string;
}

export function MobileNav({ items, contactHref }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const isActive = useIsActive();
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  function close(returnFocus: boolean) {
    setOpen(false);
    if (returnFocus) buttonRef.current?.focus();
  }

  // Escape closes; leaving the mobile breakpoint closes; page scroll is locked while open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const query = window.matchMedia("(min-width: 768px)");
    const onChange = () => {
      if (query.matches) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    query.addEventListener("change", onChange);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      query.removeEventListener("change", onChange);
      document.body.style.overflow = previous;
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="text-muted hover:bg-raised hover:text-fg inline-grid size-10 place-items-center rounded-md transition-colors"
      >
        {open ? (
          <X aria-hidden="true" className="size-5" strokeWidth={1.75} />
        ) : (
          <Menu aria-hidden="true" className="size-5" strokeWidth={1.75} />
        )}
      </button>

      <AnimatePresence>
        {open ? (
          <m.div
            ref={panelRef}
            id="mobile-menu"
            role="region"
            aria-label="Menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.2, 0.7, 0.2, 1] }}
            className="bg-bg fixed inset-x-0 bottom-0 z-40 overflow-auto px-[var(--pad)] pt-4 pb-8"
            style={{ top: "var(--header-h)" }}
          >
            <ul>
              {items.map((item, i) => (
                <m.li
                  key={item.href}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.22, delay: 0.04 + i * 0.035, ease: [0.2, 0.7, 0.2, 1] }}
                >
                  <Link
                    href={item.href}
                    onClick={() => close(false)}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={cn(
                      "border-line flex min-h-14 items-baseline gap-4 border-b py-3.5 text-2xl font-semibold tracking-tight no-underline transition-colors",
                      isActive(item.href) ? "text-accent" : "hover:text-accent",
                    )}
                  >
                    <span className="text-label text-accent">0{i + 1}</span>
                    {item.label}
                  </Link>
                </m.li>
              ))}
            </ul>
            <Link
              href={contactHref}
              onClick={() => close(false)}
              className="bg-accent text-on-accent hover:bg-accent-strong mt-6 flex min-h-12 w-full items-center justify-center rounded-md font-semibold no-underline transition-colors"
            >
              Contact
            </Link>
          </m.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
