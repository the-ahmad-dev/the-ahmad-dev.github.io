"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * The only runtime piece of the ambient-motion system. It works on the DOM directly, so no React
 * state changes and nothing re-renders:
 *  - `.dg-live` illustrations get `data-inview` while on screen, so their animation runs only then,
 *    and restart from their first cue each time they come back into view;
 *  - `html[data-doc-hidden]` is set while the tab is hidden, which pauses every illustration;
 *  - `[data-reveal]` elements get `data-seen` the first time they scroll into view (once only).
 * Animations themselves are plain CSS; see styles/motion.css.
 */
export function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const syncVisibility = () => {
      if (document.hidden) root.setAttribute("data-doc-hidden", "");
      else root.removeAttribute("data-doc-hidden");
    };
    syncVisibility();
    document.addEventListener("visibilitychange", syncVisibility);
    return () => document.removeEventListener("visibilitychange", syncVisibility);
  }, []);

  useEffect(() => {
    const live = Array.from(document.querySelectorAll<HTMLElement>(".dg-live"));
    const reveal = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));

    const liveObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const el = e.target as HTMLElement;
          const wasOutside = el.getAttribute("data-inview") === "false";
          el.setAttribute("data-inview", e.isIntersecting ? "true" : "false");
          // On coming back into view, start the sequence from its beginning so the first cue
          // appears within a second rather than after the rest of a half-finished cycle.
          if (e.isIntersecting && wasOutside) {
            for (const a of el.getAnimations({ subtree: true })) a.currentTime = 0;
          }
        }
      },
      { rootMargin: "0px", threshold: 0.2 },
    );
    live.forEach((el) => liveObserver.observe(el));

    const revealObserver = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          (e.target as HTMLElement).setAttribute("data-seen", "true");
          revealObserver.unobserve(e.target);
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.2 },
    );
    reveal.forEach((el) => {
      if (el.getAttribute("data-seen") !== "true") revealObserver.observe(el);
    });

    return () => {
      liveObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [pathname]);

  return null;
}
