"use client";

import { useSyncExternalStore } from "react";
import type { CSSProperties } from "react";
import type { Spec } from "./motion-spec";

const noSubscribe = () => () => {};
const clientReady = () => true;
const serverReady = () => false;
const delay = (at: number) => ({ "--at": `${at}s` }) as CSSProperties;
const cls = (base: string, long?: boolean, kind = "glow") => `${base} mo mo-${kind}${long ? "-l" : ""}`;
const f = (n: number) => String(Math.round(n * 10) / 10);

function Item({ s }: { s: Spec }) {
  switch (s.k) {
    case "rect":
      return <rect className={cls("dg-hl", s.long)} x={f(s.x)} y={f(s.y)} width={f(s.w)} height={f(s.h)} rx={f(s.rx ?? 0)} style={delay(s.at)} />;
    case "circle":
      return <circle className={cls("dg-hl", s.long)} cx={f(s.x)} cy={f(s.y)} r={f(s.r)} style={delay(s.at)} />;
    case "path":
      return <path className={cls("dg-hl", s.long)} d={s.d} style={delay(s.at)} />;
    case "poly":
      return <polygon className={cls("dg-hl", s.long)} points={s.points} style={delay(s.at)} />;
    case "line":
      return <path className={cls("dg-hl-line", s.long)} d={s.d} style={delay(s.at)} />;
    case "sig":
      return <path className={cls("dg-sig", s.long, "sig")} d={s.d} pathLength={100} style={delay(s.at)} />;
    case "reject":
      return (
        <g className="dg-reject mo mo-reject" style={delay(s.at)}>
          <circle className="dg-reject-bg" cx={f(s.x + 5)} cy={f(s.y + 6)} r={13} />
          <line x1={f(s.x)} y1={f(s.y)} x2={f(s.x + 10)} y2={f(s.y + 12)} />
          <line x1={f(s.x + 10)} y1={f(s.y)} x2={f(s.x)} y2={f(s.y + 12)} />
        </g>
      );
    case "check":
      return <path className="dg-check-hl mo mo-check" d={s.d} pathLength={100} style={delay(s.at)} />;
  }
}

/**
 * The animation layer of an illustration. It renders nothing on the server and on the first client
 * render, then adds the overlays after hydration. Overlays are invisible at rest (styles/motion.css),
 * so the illustration underneath is always complete.
 */
export function Overlays({ items }: { items: readonly Spec[] }) {
  // false on the server and during hydration, true afterwards: no effect, no mismatch.
  const ready = useSyncExternalStore(noSubscribe, clientReady, serverReady);
  if (!ready) return null;
  return (
    <g aria-hidden="true">
      {items.map((s, i) => (
        <Item key={i} s={s} />
      ))}
    </g>
  );
}
