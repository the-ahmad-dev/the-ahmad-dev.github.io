import { useId } from "react";
import type { ReactNode } from "react";
import { Overlays } from "./motion";
import { cycle, glowCircle, glowLine, glowPoly, glowRect, signal, type Spec } from "./motion-spec";
import { Circle, Line, Path, Rect, Text, dg } from "./primitives";

/*
 * Conceptual engineering stack: interfaces, AI, backend and data, cloud
 * infrastructure. Architecture spans every layer (dimension line); technical
 * leadership directs the whole (node cluster). Synthetic: no real system.
 * Each plane is drawn in a flat local square and projected isometrically.
 */

const CX = 290;
const W = 170;
const H = 85;
const D = 14;
const CYS = [150, 268, 386, 504] as const;

/*
 * Ambient sequence (one 15 s cycle, then a rest): leadership directs the stack, a signal enters the
 * interface layer and passes down through AI, backend and data, and cloud infrastructure, each layer
 * lighting as it receives it; the architecture dimension line then brightens across all layers.
 */
const LAYER_AT = [1.2, 3.3, 5.7, 7.9] as const;
const LINK_AT = [2.1, 4.5, 6.7] as const; // signals between layers 1-2, 2-3, 3-4
const AI_NODE_AT = 3.5;

function Plane({ cy, children }: { cy: number; children: ReactNode }) {
  return (
    <g transform={`translate(${CX} ${cy}) matrix(.85 .425 -.85 .425 0 0)`}>{children}</g>
  );
}

function Interface() {
  return (
    <>
      <Rect x={-80} y={-80} w={160} h={160} rx={6} />
      <Rect x={-80} y={-80} w={160} h={22} c="dm" rx={6} />
      <Rect x={-80} y={-52} w={40} h={132} c="dm" />
      <Rect x={-30} y={-46} w={50} h={40} rx={4} />
      <Rect x={30} y={-46} w={50} h={40} rx={4} />
      <Rect x={-30} y={2} w={110} h={30} c="dm" rx={4} />
      <Rect x={-30} y={40} w={50} h={40} rx={4} />
      <Rect x={30} y={40} w={50} h={40} c="de" rx={4} />
      <Circle x={-68} y={-69} r={3} c="de" />
      <Circle x={-58} y={-69} r={3} />
      <Circle x={-48} y={-69} r={3} />
    </>
  );
}

const AI_NODES: ReadonlyArray<readonly [number, number]> = [
  [-62, -52],
  [56, -58],
  [74, 8],
  [44, 66],
  [-46, 58],
  [-78, 4],
];

function Intelligence() {
  return (
    <>
      <Circle x={0} y={0} r={52} c="dd" />
      {AI_NODES.map(([x, y]) => (
        <Line key={`l${x}`} x1={0} y1={0} x2={x} y2={y} />
      ))}
      <Line x1={-62} y1={-52} x2={56} y2={-58} c="dd" />
      <Line x1={74} y1={8} x2={44} y2={66} c="dd" />
      <Line x1={-46} y1={58} x2={-78} y2={4} c="dd" />
      {AI_NODES.map(([x, y]) => (
        <Circle key={`n${x}`} x={x} y={y} r={8} c="dm" />
      ))}
      <Circle x={0} y={0} r={17} c="de" />
      <Circle x={0} y={0} r={5} c="adot" />
    </>
  );
}

function Services() {
  return (
    <>
      {[-85, -25, 35].map((x) => (
        <Rect key={x} x={x} y={-66} w={50} h={34} c="dm" rx={4} />
      ))}
      {[-60, 0, 60].map((x) => (
        <Line key={x} x1={x} y1={-32} x2={x} y2={-12} />
      ))}
      <Rect x={-85} y={-12} w={170} h={22} c="de" rx={4} />
      {[0, 1, 2].map((i) => (
        <Rect key={i} x={-85} y={24 + i * 18} w={52} h={14} rx={7} />
      ))}
      <Rect x={-10} y={28} w={95} h={9} c="dm" rx={4} />
      <Rect x={-10} y={46} w={70} h={9} c="dm" rx={4} />
      <Rect x={-10} y={64} w={95} h={9} c="dm" rx={4} />
    </>
  );
}

function Infrastructure() {
  const xs = [-75, -22, 31];
  const ys = [-66, -18, 30];
  return (
    <>
      <Rect x={-90} y={-84} w={180} h={168} c="dd" rx={8} />
      {ys.flatMap((y) => xs.map((x) => <Rect key={`${x}${y}`} x={x} y={y} w={44} h={36} c="dm" rx={4} />))}
      {ys.map((y) => (
        <g key={`c${y}`}>
          <Line x1={-31} y1={y + 18} x2={-22} y2={y + 18} />
          <Line x1={22} y1={y + 18} x2={31} y2={y + 18} />
        </g>
      ))}
      <Rect x={-22} y={-18} w={44} h={36} c="de" rx={4} />
    </>
  );
}

/** The element on each plane that lights up when the layer is active (drawn in plane space). */
function focusItems(index: number): Spec[] {
  const at = LAYER_AT[index] as number;
  if (index === 0) return [glowRect(30, 40, 50, 40, 4, at)];
  if (index === 1)
    return [glowCircle(0, 0, 17, at), ...AI_NODES.map(([x, y], k) => glowCircle(x, y, 8, AI_NODE_AT + k * 0.15))];
  if (index === 2) return [glowRect(-85, -12, 170, 22, 4, at)];
  return [glowRect(-22, -18, 44, 36, 4, at)];
}

const PLANES = [Interface, Intelligence, Services, Infrastructure] as const;

function Slab({ index }: { index: number }) {
  const cy = CYS[index] as number;
  const Detail = PLANES[index] as () => ReactNode;
  const top = `${CX},${cy - H} ${CX + W},${cy} ${CX},${cy + H} ${CX - W},${cy}`;
  const left = `${CX - W},${cy} ${CX},${cy + H} ${CX},${cy + H + D} ${CX - W},${cy + D}`;
  const right = `${CX},${cy + H} ${CX + W},${cy} ${CX + W},${cy + D} ${CX},${cy + H + D}`;
  return (
    <g className="dg-slab" style={{ "--i": index } as React.CSSProperties}>
      <polygon className="dg-sf-l" points={left} />
      <polygon className="dg-sf-r" points={right} />
      <polygon className={dg(index === 1 ? "sf-top sf-em" : "sf-top")} points={top} />
      <Plane cy={cy}>
        <Detail />
        <Overlays items={focusItems(index)} />
      </Plane>
      <Overlays items={[glowPoly(top, LAYER_AT[index] as number)]} />
    </g>
  );
}

const PILLARS = [CX - 112, CX - 64, CX + 64, CX + 112];

export function HeroStack({ className }: { className?: string }) {
  const id = useId();
  const glow = `${id}-glow`;
  const shadow = `${id}-shadow`;

  // Painter's order: bottom plane first, posts between planes, top plane last.
  const layers: ReactNode[] = [];
  for (let i = 3; i >= 0; i--) {
    layers.push(<Slab key={`s${i}`} index={i} />);
    if (i > 0) {
      const up = CYS[i - 1] as number;
      const lo = CYS[i] as number;
      layers.push(
        <g key={`p${i}`}>
          {PILLARS.map((px) => (
            <g key={px}>
              <Line x1={px} y1={up + 24} x2={px} y2={lo - 22} c="flow" />
              <Circle x={px} y={lo - 22} r={3} c="adot" />
              <Overlays
                items={[signal(`M${px} ${up + 24} V${lo - 22}`, (LINK_AT[i - 1] as number) + PILLARS.indexOf(px) * 0.12)]}
              />
            </g>
          ))}
        </g>,
      );
    }
  }

  return (
    <div className={`dg dg-hero dg-live ${className ?? ""}`} style={cycle(15)}>
      <svg
        viewBox="0 0 580 620"
        role="img"
        aria-labelledby={`${id}-t ${id}-d`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id={`${id}-t`}>Conceptual engineering stack</title>
        <desc id={`${id}-d`}>
          Four stacked layers: interfaces, AI, backend services and data, and cloud
          infrastructure. A dimension line on the left marks architecture spanning all layers,
          and a small node cluster above marks technical leadership directing the stack.
        </desc>
        <defs>
          <radialGradient id={glow} cx="50%" cy="50%" r="50%">
            <stop offset="0" style={{ stopColor: "var(--accent)", stopOpacity: 0.16 }} />
            <stop offset="1" style={{ stopColor: "var(--accent)", stopOpacity: 0 }} />
          </radialGradient>
          <radialGradient id={shadow} cx="50%" cy="50%" r="50%">
            <stop offset="0" style={{ stopColor: "var(--shadow-color)", stopOpacity: 0.55 }} />
            <stop offset="1" style={{ stopColor: "var(--shadow-color)", stopOpacity: 0 }} />
          </radialGradient>
        </defs>
        <circle cx="290" cy="320" r="270" fill={`url(#${glow})`} />
        <ellipse cx="290" cy="578" rx="210" ry="30" fill={`url(#${shadow})`} />

        {/* Blueprint corner ticks */}
        {(
          [
            [24, 24, 1, 1],
            [556, 24, -1, 1],
            [24, 596, 1, -1],
            [556, 596, -1, -1],
          ] as const
        ).map(([x, y, dx, dy]) => (
          <Path key={`${x}${y}`} d={`M${x + dx * 18} ${y} H${x} V${y + dy * 18}`} c="tick" />
        ))}

        {/* Architecture: dimension line spanning every layer */}
        <Path d="M44 110 V548" c="dim" />
        <Path d="M38 110 H50 M38 548 H50" c="dim" />
        {CYS.map((cy) => (
          <Path key={cy} d={`M44 ${cy} H${CX - W - 10}`} c="dim dot-line" />
        ))}
        <Overlays items={[glowLine("M44 110 V548", 9.4, true)]} />
        <Text x={30} y={330} c="al lbl" anchor="middle" transform="rotate(-90 30 330)">
          ARCHITECTURE
        </Text>

        {layers}

        {/* Technical leadership: a small cluster directing the top plane */}
        <Line x1={426} y1={100} x2={426} y2={138} c="flow" />
        <Circle x={426} y={138} r={3} c="adot" />
        <Line x1={396} y1={44} x2={452} y2={62} />
        <Line x1={452} y1={62} x2={426} y2={100} />
        <Line x1={426} y1={100} x2={396} y2={44} />
        <Circle x={396} y={44} r={7} c="dm" />
        <Circle x={452} y={62} r={7} c="dm" />
        <Circle x={426} y={100} r={9} c="de" />
        <Overlays items={[glowCircle(426, 100, 9, 0.2), signal("M426 100 V138", 0.5)]} />
        <Text x={462} y={52} c="al lbl">
          LEADERSHIP
        </Text>

        {/* Layer badges (decorative; the HTML legend carries the meaning) */}
        {CYS.map((cy, i) => (
          <g key={`b${cy}`} className="dg-lbl" aria-hidden="true">
            <Line x1={CX + W + 4} y1={cy} x2={CX + W + 14} y2={cy} />
            <circle className="dg-badge" cx={CX + W + 26} cy={cy} r={14} />
            <text className="dg-bn" x={CX + W + 26} y={cy + 5} textAnchor="middle">
              0{i + 1}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
