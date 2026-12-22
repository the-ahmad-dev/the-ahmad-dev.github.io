import type { ReactNode } from "react";

/** Prefix design-system classes: "de dash" becomes "dg-de dg-dash". */
export function dg(classes: string): string {
  return classes
    .split(" ")
    .filter(Boolean)
    .map((c) => `dg-${c}`)
    .join(" ");
}

const f = (n: number) => String(Math.round(n * 10) / 10);

interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
  c?: string;
  rx?: number;
}

export function Rect({ x, y, w, h, c = "d", rx = 0 }: Box) {
  return <rect className={dg(c)} x={f(x)} y={f(y)} width={f(w)} height={f(h)} rx={f(rx)} />;
}

export function Line({
  x1,
  y1,
  x2,
  y2,
  c = "dl",
}: {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  c?: string;
}) {
  return <line className={dg(c)} x1={f(x1)} y1={f(y1)} x2={f(x2)} y2={f(y2)} />;
}

export function Path({ d, c = "dl", markerEnd }: { d: string; c?: string; markerEnd?: string }) {
  return <path className={dg(c)} d={d} markerEnd={markerEnd} />;
}

export function Circle({ x, y, r, c = "d" }: { x: number; y: number; r: number; c?: string }) {
  return <circle className={dg(c)} cx={f(x)} cy={f(y)} r={f(r)} />;
}

interface TextProps {
  x: number;
  y: number;
  c?: string;
  anchor?: "start" | "middle" | "end";
  transform?: string;
  children: ReactNode;
}

export function Text({ x, y, c = "at", anchor, transform, children }: TextProps) {
  return (
    <text className={dg(c)} x={f(x)} y={f(y)} textAnchor={anchor} transform={transform}>
      {children}
    </text>
  );
}

/** Arrow-head markers with ids unique to one SVG instance. */
export function Markers({ id }: { id: string }) {
  return (
    <>
      <marker
        id={`${id}-ah`}
        className="dg-arrow"
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 1 L10 5 L0 9 z" />
      </marker>
      <marker
        id={`${id}-ahe`}
        className="dg-arrow-em"
        viewBox="0 0 10 10"
        refX="9"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0 1 L10 5 L0 9 z" />
      </marker>
    </>
  );
}

/** Edge with an arrow head. `em` uses the accent; `dash` draws it dashed. */
export function Edge({
  id,
  d,
  em = false,
  dash = false,
}: {
  id: string;
  d: string;
  em?: boolean;
  dash?: boolean;
}) {
  return (
    <path
      className={dg(`ed${em ? " em" : ""}${dash ? " dash" : ""}`)}
      d={d}
      markerEnd={`url(#${id}-${em ? "ahe" : "ah"})`}
    />
  );
}
