import type { CSSProperties } from "react";

/*
 * Overlay descriptions for illustration motion, as plain data. They are turned into SVG after the
 * page has hydrated (see motion.tsx), so the animation layer adds nothing to the server HTML or to
 * the first paint, and a page without JavaScript shows the complete static illustration.
 * `at` is the start time, in seconds, within the illustration's cycle (`--cycle`).
 */

export type Spec =
  | { k: "rect"; x: number; y: number; w: number; h: number; rx?: number; at: number; long?: boolean }
  | { k: "circle"; x: number; y: number; r: number; at: number; long?: boolean }
  | { k: "path"; d: string; at: number; long?: boolean }
  | { k: "poly"; points: string; at: number; long?: boolean }
  | { k: "line"; d: string; at: number; long?: boolean }
  | { k: "sig"; d: string; at: number; long?: boolean }
  | { k: "reject"; x: number; y: number; at: number }
  | { k: "check"; d: string; at: number };

/** Soft activation of a rectangle: border and fill brighten, then ease back. */
export const glowRect = (x: number, y: number, w: number, h: number, rx: number, at: number, long?: boolean): Spec => ({ k: "rect", x, y, w, h, rx, at, long });
export const glowCircle = (x: number, y: number, r: number, at: number, long?: boolean): Spec => ({ k: "circle", x, y, r, at, long });
/** Activation of a closed path shape. */
export const glowPath = (d: string, at: number, long?: boolean): Spec => ({ k: "path", d, at, long });
export const glowPoly = (points: string, at: number, long?: boolean): Spec => ({ k: "poly", points, at, long });
/** Stroke-only brightening of a line or open path. */
export const glowLine = (d: string, at: number, long?: boolean): Spec => ({ k: "line", d, at, long });
/** A short signal that travels along a path from its start to its end, then disappears. */
export const signal = (d: string, at: number, long?: boolean): Spec => ({ k: "sig", d, at, long });
/** A rejected request: a cross that appears, holds briefly and fades. */
export const reject = (x: number, y: number, at: number): Spec => ({ k: "reject", x, y, at });
/** A check mark that draws itself, holds and fades. */
export const checkDraw = (d: string, at: number): Spec => ({ k: "check", d, at });

export const cycle = (seconds: number) => ({ "--cycle": `${seconds}s` }) as CSSProperties;
