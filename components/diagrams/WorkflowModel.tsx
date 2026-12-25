import { useId } from "react";
import type { ReactNode } from "react";
import { Overlays } from "./motion";
import { cycle, glowRect, signal, type Spec } from "./motion-spec";
import { Edge, Line, Markers, Rect, Text } from "./primitives";

/* Ambient sequences (18 s cycle), in zone-local coordinates. */
const DOMAIN_AMBIENT: Spec[] = [
  glowRect(0, 0, 112, 66, 6, 0.4),
  signal("M112 33 H188", 0.9),
  glowRect(188, 0, 112, 66, 6, 1.6),
  glowRect(188, 100, 112, 66, 6, 12.2),
];
const TIME_AMBIENT: Spec[] = [
  signal("M0 78 H300", 2.4, true),
  glowRect(14, 56, 84, 24, 5, 2.8),
  glowRect(108, 56, 84, 24, 5, 3.5),
  glowRect(206, 56, 78, 24, 5, 4.2),
  ...[0, 1, 2, 3, 4].map((k) => glowRect(14 + k * 56, 112, 40, 18, 4, 5.0 + k * 0.22)),
];
const FLOW_AMBIENT: Spec[] = [
  glowRect(0, 40, 90, 30, 15, 6.4),
  signal("M45 55 H150", 6.8),
  glowRect(105, 40, 90, 30, 15, 7.6),
  signal("M150 55 H255", 8.0),
  glowRect(210, 40, 90, 30, 15, 8.8),
  glowRect(0, 40, 90, 30, 15, 10.0),
  signal("M45 70 C45 110, 70 127, 103 127", 10.4, true),
  glowRect(105, 112, 90, 30, 15, 11.5),
  signal("M255 40 C255 4, 195 4, 160 38", 12.7, true),
  glowRect(105, 40, 90, 30, 15, 13.8),
  glowRect(210, 40, 90, 30, 15, 14.5),
];

function Entity({ x, y, w, h, title, em = false }: { x: number; y: number; w: number; h: number; title: string; em?: boolean }) {
  return (
    <>
      <Rect x={x} y={y} w={w} h={h} c={em ? "de" : "dm"} rx={6} />
      <Line x1={x} y1={y + 22} x2={x + w} y2={y + 22} />
      <Text x={x + 8} y={y + 16}>{title}</Text>
      <Line x1={x + 8} y1={y + 37} x2={x + 8 + (w - 16) * 0.62} y2={y + 37} />
      <Line x1={x + 8} y1={y + 49} x2={x + 8 + (w - 16) * 0.45} y2={y + 49} />
    </>
  );
}

function Zone({ ox, oy, children }: { ox: number; oy: number; children: ReactNode }) {
  return <g transform={`translate(${ox} ${oy})`}>{children}</g>;
}

function DomainZone({ ox, oy }: { ox: number; oy: number }) {
  return (
    <Zone ox={ox} oy={oy}>
      <Text x={0} y={-8} c="al">DOMAIN MODEL</Text>
      <Entity x={0} y={0} w={112} h={66} title="Person" />
      <Entity x={188} y={0} w={112} h={66} title="Work day" em />
      <Entity x={0} y={100} w={112} h={66} title="Leave" />
      <Entity x={188} y={100} w={112} h={66} title="Holiday" />
      <Line x1={112} y1={33} x2={188} y2={33} />
      <Line x1={112} y1={29} x2={112} y2={37} />
      <Line x1={188} y1={29} x2={188} y2={37} />
      <Line x1={56} y1={66} x2={56} y2={100} />
      <Line x1={52} y1={66} x2={60} y2={66} />
      <Line x1={52} y1={100} x2={60} y2={100} />
      <Line x1={188} y1={133} x2={112} y2={133} />
      <Line x1={112} y1={129} x2={112} y2={137} />
      <Line x1={244} y1={66} x2={244} y2={100} c="dl dash" />
      {/* Ambient: related entities activate in turn; a holiday change activates Holiday later. */}
      <Overlays items={DOMAIN_AMBIENT} />
    </Zone>
  );
}

function TimeZone({ ox, oy }: { ox: number; oy: number }) {
  return (
    <Zone ox={ox} oy={oy}>
      <Text x={0} y={-8} c="al">TIME, SETTLED ON READ</Text>
      <Line x1={0} y1={78} x2={300} y2={78} />
      <Line x1={150} y1={30} x2={150} y2={108} c="dl dash" />
      <Text x={150} y={22} c="al" anchor="middle">midnight</Text>
      <Rect x={14} y={56} w={84} h={24} c="dm" rx={5} />
      <Rect x={108} y={56} w={84} h={24} c="dm" rx={5} />
      <Rect x={206} y={56} w={78} h={24} c="de dash" rx={5} />
      <Text x={24} y={72}>work</Text>
      <Text x={214} y={72}>open</Text>
      <Text x={245} y={46} c="al" anchor="middle">virtual end</Text>
      {[0, 1, 2, 3, 4].map((k) => (
        <Rect key={k} x={14 + k * 56} y={112} w={40} h={18} rx={4} />
      ))}
      <Text x={14} y={150} c="al">attendance, derived</Text>
      {/* Ambient: a highlight travels the work day; the open block settles; attendance is derived. */}
      <Overlays items={TIME_AMBIENT} />
    </Zone>
  );
}

function FlowZone({ ox, oy, id }: { ox: number; oy: number; id: string }) {
  return (
    <Zone ox={ox} oy={oy}>
      <Text x={0} y={-8} c="al">WORKFLOW</Text>
      <Rect x={0} y={40} w={90} h={30} c="dm" rx={15} />
      <Text x={45} y={59} anchor="middle">Requested</Text>
      <Rect x={105} y={40} w={90} h={30} c="de" rx={15} />
      <Text x={150} y={59} anchor="middle">Approved</Text>
      <Rect x={210} y={40} w={90} h={30} c="dm" rx={15} />
      <Text x={255} y={59} anchor="middle">Recounted</Text>
      <Edge id={id} d="M90 55 H103" em />
      <Edge id={id} d="M195 55 H208" em />
      <Rect x={105} y={112} w={90} h={30} c="dm" rx={15} />
      <Text x={150} y={131} anchor="middle">Rejected</Text>
      <Edge id={id} d="M45 70 C45 110, 70 127, 103 127" />
      <Edge id={id} d="M255 40 C255 4, 195 4, 160 38" dash />
      <Text x={205} y={12} c="al" anchor="middle">holiday change</Text>
      {/* Ambient: approve path, then the rejected alternative, then a holiday change recounts leave. */}
      <Overlays items={FLOW_AMBIENT} />
    </Zone>
  );
}

const DESC =
  "Three views of one domain. An entity model relating people, work days, leave and holidays. A timeline where a work day that crosses midnight or stays open is settled when read, with attendance derived from it. A workflow where a request is approved or rejected and approved leave is recounted when a holiday changes.";

/**
 * Domain and workflow modelling. `wide` is a three-zone band; `compact` stacks the zones for
 * phones. Both are rendered and switched with CSS so each stays legible. Synthetic.
 */
export function WorkflowModel({ variant }: { variant: "wide" | "compact" }) {
  const id = useId();
  const compact = variant === "compact";
  return (
    <div className={`dg dg-card dg-live ${compact ? "dg-compact" : "dg-wide"}`} style={cycle(18)}>
      <svg
        viewBox={compact ? "0 0 320 610" : "0 0 940 200"}
        role="img"
        aria-labelledby={`${id}-t ${id}-d`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <title id={`${id}-t`}>Domain and workflow modelling</title>
        <desc id={`${id}-d`}>{DESC}</desc>
        <defs>
          <Markers id={id} />
        </defs>
        {compact ? (
          <>
            <DomainZone ox={10} oy={24} />
            <TimeZone ox={10} oy={224} />
            <FlowZone ox={10} oy={424} id={id} />
          </>
        ) : (
          <>
            <DomainZone ox={10} oy={28} />
            <TimeZone ox={320} oy={28} />
            <FlowZone ox={630} oy={28} id={id} />
          </>
        )}
      </svg>
    </div>
  );
}
