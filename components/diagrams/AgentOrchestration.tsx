import { useId } from "react";
import { Overlays } from "./motion";
import { checkDraw, cycle, glowCircle, glowPath, glowRect, signal, type Spec } from "./motion-spec";
import { Circle, Edge, Line, Markers, Path, Rect, Text } from "./primitives";

type Glyph = "db" | "doc" | "chart" | "write" | "search";

function ToolNode({ x, y, glyph, write = false }: { x: number; y: number; glyph: Glyph; write?: boolean }) {
  return (
    <>
      <Rect x={x - 16} y={y - 16} w={32} h={32} c={write ? "de" : "dm"} rx={8} />
      {glyph === "db" && (
        <>
          <Path d={`M${x - 8} ${y - 6} a8 3 0 0 1 16 0 v12 a8 3 0 0 1 -16 0 z`} />
          <Path d={`M${x - 8} ${y - 6} a8 3 0 0 0 16 0`} />
        </>
      )}
      {glyph === "doc" && (
        <>
          <Rect x={x - 7} y={y - 9} w={14} h={18} rx={2} />
          <Line x1={x - 3} y1={y - 3} x2={x + 3} y2={y - 3} />
          <Line x1={x - 3} y1={y + 2} x2={x + 3} y2={y + 2} />
        </>
      )}
      {glyph === "chart" && (
        <>
          <Rect x={x - 8} y={y} w={4} h={8} c="dm" />
          <Rect x={x - 2} y={y - 7} w={4} h={15} c="dm" />
          <Rect x={x + 4} y={y - 3} w={4} h={11} c="dm" />
        </>
      )}
      {glyph === "write" && (
        <>
          <Rect x={x - 8} y={y - 2} w={16} h={11} rx={2} />
          <Path d={`M${x - 4} ${y - 2} v-3 a4 4 0 0 1 8 0 v3`} />
        </>
      )}
      {glyph === "search" && (
        <>
          <Circle x={x - 2} y={y - 2} r={6} />
          <Line x1={x + 2.5} y1={y + 2.5} x2={x + 8} y2={y + 8} />
        </>
      )}
    </>
  );
}

const AX = 300;
const AY = 170;

const TOOLS: ReadonlyArray<{ x: number; y: number; glyph: Glyph; write?: boolean }> = [
  { x: 300, y: 70, glyph: "db" },
  { x: 387, y: 120, glyph: "doc" },
  { x: 387, y: 220, glyph: "chart" },
  { x: 213, y: 220, glyph: "write", write: true },
  { x: 213, y: 120, glyph: "search" },
];

/* Ambient sequence (14 s cycle): request, router, guard, agent; a read tool call and its response; state; a consequential call to confirmation; a direct dispatch. */
const AMBIENT: Spec[] = [
  glowRect(14, 158, 52, 24, 12, 0.2),
  signal("M66 170 H270", 0.6),
  glowPath("M120 146 L144 170 L120 194 L96 170 Z", 1.1),
  glowPath("M205 158 l10 4 v10 q0 8 -10 12 q-10 -4 -10 -12 v-10 z", 1.7),
  glowCircle(AX, AY, 30, 2.2),
  signal(`M${AX} ${AY} L213 120`, 2.8),
  glowRect(197, 104, 32, 32, 8, 3.6),
  signal(`M213 120 L${AX} ${AY}`, 4.0),
  signal(`M${AX} ${AY + 30} V252`, 4.9),
  glowPath(`M${AX - 22} 262 a22 7 0 0 1 44 0 v20 a22 7 0 0 1 -44 0 z`, 5.7),
  glowCircle(AX, AY, 30, 6.2),
  signal(`M${AX} ${AY} L213 220`, 6.8),
  glowRect(197, 204, 32, 32, 8, 7.6),
  signal("M330 170 H436", 7.7),
  glowRect(440, 152, 60, 36, 8, 8.7),
  checkDraw("M458 170 l7 7 l14 -14", 8.9),
  signal("M120 146 V120 H196", 9.8, true),
  glowRect(197, 104, 32, 32, 8, 11.0),
];

/** Agent orchestration: router, guard, central agent, tools, state, human confirmation. Synthetic. */
export function AgentOrchestration({ className }: { className?: string }) {
  const id = useId();
  return (
    <div className={`dg dg-agent dg-card dg-live ${className ?? ""}`} style={cycle(14)}>
      <svg viewBox="0 0 520 340" role="img" aria-labelledby={`${id}-t ${id}-d`} xmlns="http://www.w3.org/2000/svg">
        <title id={`${id}-t`}>Agent orchestration</title>
        <desc id={`${id}-d`}>
          A request passes through a router and a guard to a central agent. The agent calls tools
          arranged around it, keeps its state in a store below, and hands consequential actions to
          a person for confirmation. Simple requests are dispatched directly to a tool.
        </desc>
        <defs>
          <Markers id={id} />
        </defs>
        <Circle x={AX} y={AY} r={100} c="ring" />
        <Circle x={AX} y={AY} r={62} c="ring2" />
        {TOOLS.map((t) => (
          <Line key={`${t.x}${t.y}`} x1={AX} y1={AY} x2={t.x} y2={t.y} c={t.write ? "dl em" : "dl"} />
        ))}

        {/* Request, router, guard */}
        <Rect x={14} y={158} w={52} h={24} c="dm" rx={12} />
        <Edge id={id} d="M66 170 H92" />
        <Path d="M120 146 L144 170 L120 194 L96 170 Z" c="dm" />
        <Edge id={id} d="M144 170 H270" em />
        <Path d="M205 158 l10 4 v10 q0 8 -10 12 q-10 -4 -10 -12 v-10 z" c="dm" />
        <Edge id={id} d="M120 146 V120 H196" em dash />
        <Edge id={id} d="M120 194 V232" />
        <Rect x={96} y={232} w={48} h={22} c="dm" rx={11} />

        {/* Agent core and tools */}
        <Circle x={AX} y={AY} r={30} c="de" />
        <Circle x={AX} y={AY} r={9} c="adot" />
        {TOOLS.map((t) => (
          <ToolNode key={`n${t.x}${t.y}`} {...t} />
        ))}

        {/* State store */}
        <Line x1={AX} y1={AY + 30} x2={AX} y2={252} c="dl dash" />
        <Path d={`M${AX - 22} 262 a22 7 0 0 1 44 0 v20 a22 7 0 0 1 -44 0 z`} c="dm" />
        <Path d={`M${AX - 22} 262 a22 7 0 0 0 44 0`} />

        {/* Human confirmation */}
        <Edge id={id} d="M330 170 H436" em />
        <Rect x={440} y={152} w={60} h={36} c="dm" rx={8} />
        <Path d="M458 170 l7 7 l14 -14" c="check" />

        <Overlays items={AMBIENT} />

        <Text x={120} y={214} c="al lbl" anchor="middle">ROUTER</Text>
        <Text x={205} y={150} c="al lbl" anchor="middle">GUARD</Text>
        <Text x={AX} y={306} c="al lbl" anchor="middle">STATE</Text>
        <Text x={470} y={206} c="al lbl" anchor="middle">CONFIRM</Text>
        <Text x={AX} y={52} c="al lbl" anchor="middle">TOOLS</Text>
        <Text x={40} y={200} c="al lbl" anchor="middle">REQUEST</Text>
      </svg>
    </div>
  );
}
