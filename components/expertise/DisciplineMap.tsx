"use client";

import { useId, useState } from "react";
import { Overlays } from "@/components/diagrams/motion";
import { cycle, glowRect, signal, type Spec } from "@/components/diagrams/motion-spec";

/*
 * How the six disciplines connect. The four layers of the hero illustration run left to right
 * (interfaces, AI, backend and data, cloud); hands-on engineering and technical leadership act on
 * all four through the bus beneath them. Pointing at, or focusing, a discipline lights up what it
 * connects to. Every node is a plain link to its section, so the map works without JavaScript.
 * Disciplines are numbered as in `disciplines`: 1 hands-on, 2 AI, 3 backend, 4 cloud, 5 full-stack,
 * 6 leadership.
 */

const W = 150;
const H = 54;
const ROW1 = 40;
const ROW2 = 176;
const BUS = 134;

/** Row-one nodes, left to right, with their discipline number. */
const LAYERS = [
  { n: 5, x: 20, label: "Full-stack interfaces" },
  { n: 2, x: 210, label: "AI and LLM systems" },
  { n: 3, x: 400, label: "Backend and data" },
  { n: 4, x: 590, label: "Cloud and DevOps" },
] as const;
const CROSS = [
  { n: 1, x: 115, label: "Hands-on engineering" },
  { n: 6, x: 495, label: "Technical leadership" },
] as const;

const cx = (x: number) => x + W / 2;

/** Ambient: a signal passes through the four layers, then the bus activates both cross-cutting disciplines. */
const AMBIENT: Spec[] = [
  glowRect(20, ROW1, W, H, 8, 0.6),
  signal(`M${20 + W} ${ROW1 + H / 2} H210`, 1.3),
  glowRect(210, ROW1, W, H, 8, 2.2),
  signal(`M${210 + W} ${ROW1 + H / 2} H400`, 2.9),
  glowRect(400, ROW1, W, H, 8, 3.8),
  signal(`M${400 + W} ${ROW1 + H / 2} H590`, 4.5),
  glowRect(590, ROW1, W, H, 8, 5.4),
  signal(`M${cx(590)} ${BUS} H${cx(20)}`, 6.4, true),
  glowRect(115, ROW2, W, H, 8, 7.6),
  glowRect(495, ROW2, W, H, 8, 8.0),
];

/** Which nodes are lit when `active` is hovered or focused. */
function related(active: number | null): Set<number> {
  const set = new Set<number>();
  if (active === null) return set;
  set.add(active);
  const layers = [5, 2, 3, 4];
  if (layers.includes(active)) {
    set.add(1);
    set.add(6);
    const i = layers.indexOf(active);
    if (layers[i - 1]) set.add(layers[i - 1] as number);
    if (layers[i + 1]) set.add(layers[i + 1] as number);
  } else {
    layers.forEach((n) => set.add(n));
  }
  return set;
}

export function DisciplineMap({ titles }: { titles: readonly string[] }) {
  const id = useId();
  const [active, setActive] = useState<number | null>(null);
  const on = related(active);
  const lit = (n: number) => on.has(n);
  const dim = active !== null;
  // A bus segment is lit when its layer, or either cross-cutting discipline, is active.
  const busLit = active !== null;

  const node = (n: number, x: number, y: number, label: string, accent = false) => {
    const title = titles[n - 1] ?? label;
    return (
      <a
        key={n}
        href={`#discipline-${n}`}
        aria-label={`${title}: go to section`}
        className="dm-node"
        onPointerEnter={() => setActive(n)}
        onPointerLeave={() => setActive(null)}
        onFocus={() => setActive(n)}
        onBlur={() => setActive(null)}
      >
        <rect
          x={x}
          y={y}
          width={W}
          height={H}
          rx={8}
          className={`dm-box ${accent ? "dm-box-accent" : ""} ${lit(n) ? "is-lit" : ""} ${dim && !lit(n) ? "is-dim" : ""}`}
        />
        <text x={x + 14} y={y + 22} className="dm-num">
          0{n}
        </text>
        <text x={x + 14} y={y + 42} className={`dm-label ${dim && !lit(n) ? "is-dim" : ""}`}>
          {label}
        </text>
      </a>
    );
  };

  return (
    <div className="dg dg-live dm" style={cycle(12)}>
      <svg
        viewBox="0 0 760 250"
        role="group"
        aria-labelledby={`${id}-t`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id={`${id}-t`}>How the six disciplines connect</title>

        {/* Flow between layers */}
        {LAYERS.slice(0, -1).map((l, i) => {
          const next = LAYERS[i + 1];
          if (!next) return null;
          const hot = lit(l.n) && lit(next.n);
          return (
            <path
              key={`e${l.n}`}
              d={`M${l.x + W} ${ROW1 + H / 2} H${next.x}`}
              className={`dm-edge ${hot ? "is-lit" : ""}`}
            />
          );
        })}
        {/* Bus under the four layers, with a drop from each */}
        <path d={`M${cx(20)} ${BUS} H${cx(590)}`} className={`dm-edge dm-bus ${busLit ? "is-lit" : ""}`} />
        {LAYERS.map((l) => (
          <path
            key={`d${l.n}`}
            d={`M${cx(l.x)} ${ROW1 + H} V${BUS}`}
            className={`dm-edge ${lit(l.n) ? "is-lit" : ""}`}
          />
        ))}
        {CROSS.map((c) => (
          <path
            key={`c${c.n}`}
            d={`M${cx(c.x)} ${BUS} V${ROW2}`}
            className={`dm-edge ${lit(c.n) ? "is-lit" : ""}`}
          />
        ))}

        {/* Ambient: a signal passes through the four layers, then the bus activates both cross-cutting disciplines. */}
        <Overlays items={AMBIENT} />

        {LAYERS.map((l) => node(l.n, l.x, ROW1, l.label))}
        {CROSS.map((c) => node(c.n, c.x, ROW2, c.label, true))}
      </svg>
    </div>
  );
}
