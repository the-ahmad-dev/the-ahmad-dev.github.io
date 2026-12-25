"use client";

import { LazyMotion, MotionConfig } from "motion/react";
import type { ReactNode } from "react";
import { MotionController } from "./MotionController";

/** Loads Motion's DOM features lazily and honours the visitor's reduced-motion preference. */
export function Providers({ children }: { children: ReactNode }) {
  return (
    <LazyMotion features={() => import("@/lib/motion-features").then((m) => m.default)} strict>
      <MotionConfig reducedMotion="user">
        <MotionController />
        {children}
      </MotionConfig>
    </LazyMotion>
  );
}
