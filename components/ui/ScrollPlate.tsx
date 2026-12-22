"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

/**
 * Frame for a diagram. When the diagram is wider than the frame it scrolls horizontally and
 * becomes keyboard-focusable; otherwise it is plain content with no extra tab stop.
 */
export function ScrollPlate({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () => {
      if (el.scrollWidth > el.clientWidth + 2) {
        el.tabIndex = 0;
        el.setAttribute("role", "group");
        el.setAttribute("aria-label", "Diagram, scrolls horizontally");
      } else {
        el.removeAttribute("tabindex");
        el.removeAttribute("role");
        el.removeAttribute("aria-label");
      }
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="plate-scroll p-3 sm:p-4">
      {children}
    </div>
  );
}
