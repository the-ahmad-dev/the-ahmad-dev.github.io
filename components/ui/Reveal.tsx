"use client";

import { animate } from "motion/mini";
import { useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { ElementType, ReactNode } from "react";

interface RevealProps {
  as?: ElementType;
  className?: string;
  delay?: number;
  children: ReactNode;
}

/**
 * Section entrance. The server HTML is fully visible. After hydration, content that is
 * below the fold is lowered and faded, then eased in when it scrolls into view. Content
 * already on screen is never hidden, and nothing animates under reduced motion.
 */
export function Reveal({ as: Tag = "div", className, delay = 0, children }: RevealProps) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduce) return;
    if (el.getBoundingClientRect().top <= window.innerHeight * 0.92) return;

    el.style.opacity = "0";
    el.style.transform = "translateY(14px)";
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        observer.disconnect();
        animate(
          el,
          { opacity: 1, transform: "translateY(0px)" },
          { duration: 0.45, delay, ease: [0.2, 0.7, 0.2, 1] },
        ).then(() => {
          el.style.opacity = "";
          el.style.transform = "";
        });
      },
      { rootMargin: "0px 0px -6% 0px", threshold: 0.04 },
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      el.style.opacity = "";
      el.style.transform = "";
    };
  }, [reduce, delay]);

  return (
    <Tag ref={ref} className={className}>
      {children}
    </Tag>
  );
}
