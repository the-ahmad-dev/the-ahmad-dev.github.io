import { useId } from "react";
import { Overlays } from "./motion";
import { cycle, glowLine, glowPath, glowRect, reject, signal, type Spec } from "./motion-spec";
import { Circle, Edge, Line, Markers, Path, Rect, Text } from "./primitives";

const LANES = [70, 170, 270] as const;

function Marker({ kind, x, y, accent }: { kind: number; x: number; y: number; accent: boolean }) {
  const c = accent ? "de" : "d";
  if (kind === 0) return <Circle x={x} y={y} r={7} c={c} />;
  if (kind === 1) return <Rect x={x - 6} y={y - 6} w={12} h={12} c={c} rx={2} />;
  return <Path d={`M${x} ${y - 8} L${x + 8} ${y + 6} L${x - 8} ${y + 6} Z`} c={c} />;
}

/*
 * Ambient sequence (16 s cycle). Each tenant's request passes its own gate and reaches only its own
 * partition (solid path, partition lights). A request aimed at another tenant's partition runs along
 * the dashed path, meets the boundary, and ends in a cross that fades.
 */
const AMBIENT: Spec[] = [
  ...([[1, 0.4], [0, 2.6], [2, 4.8]] as const).flatMap(([k, t0]) => {
    const yc = LANES[k] as number;
    return [
      signal(`M144 ${yc} H236`, t0),
      glowPath(`M250 ${yc - 9} l9 9 l-9 9 l-9 -9 z`, t0 + 0.8),
      signal(`M264 ${yc} H344`, t0 + 0.9),
      glowRect(350, yc - 34, 140, 68, 8, t0 + 1.8),
    ];
  }),
  signal("M144 84 C190 104, 220 116, 238 118", 6.4, true),
  glowLine("M250 100 V138", 8.4),
  reject(236, 112, 8.5),
  signal("M144 256 C190 236, 220 224, 238 222", 10.0, true),
  glowLine("M250 202 V240", 12.0),
  reject(236, 216, 12.1),
];

/** Multi-tenant data isolation: tenants, policy boundary with gates, isolated partitions. Synthetic. */
export function TenantIsolation({ className }: { className?: string }) {
  const id = useId();
  return (
    <div className={`dg dg-tenant dg-card dg-live ${className ?? ""}`} style={cycle(16)}>
      <svg viewBox="0 0 520 340" role="img" aria-labelledby={`${id}-t ${id}-d`} xmlns="http://www.w3.org/2000/svg">
        <title id={`${id}-t`}>Multi-tenant data isolation</title>
        <desc id={`${id}-d`}>
          Three tenants on the left each reach only their own partition of a shared data store on
          the right. Each request passes through its own gate in a policy boundary. Attempts to
          reach another tenant partition are stopped at the boundary.
        </desc>
        <defs>
          <Markers id={id} />
        </defs>
        <Rect x={244} y={14} w={12} h={312} c="wall" rx={3} />
        <Path d="M250 14 V326" c="membrane" />
        {LANES.map((yc, k) => (
          <g key={yc}>
            <Rect x={24} y={yc - 34} w={120} h={68} c="dm" rx={10} />
            <Marker kind={k} x={50} y={yc} accent={k === 1} />
            {[0, 1, 2, 3].map((j) => (
              <g key={j}>
                <Circle x={80 + j * 17} y={yc - 12} r={3} c="dotm" />
                <Circle x={80 + j * 17} y={yc + 12} r={3} c="dotm" />
              </g>
            ))}
            <Line x1={70} y1={yc} x2={130} y2={yc} />
            <Rect x={350} y={yc - 34} w={140} h={68} c="dm" rx={8} />
            <Marker kind={k} x={376} y={yc} accent={k === 1} />
            {[0, 1, 2].map((j) => (
              <Line key={j} x1={396} y1={yc - 16 + j * 16} x2={474} y2={yc - 16 + j * 16} />
            ))}
            <Edge id={id} d={`M144 ${yc} H236`} em />
            <Edge id={id} d={`M264 ${yc} H344`} em />
            <Path d={`M250 ${yc - 9} l9 9 l-9 9 l-9 -9 z`} c="gate" />
          </g>
        ))}
        {/* Blocked cross-tenant attempts */}
        <Edge id={id} d="M144 84 C190 104, 220 116, 238 118" dash />
        <Line x1={236} y1={112} x2={246} y2={124} c="dx" />
        <Line x1={246} y1={112} x2={236} y2={124} c="dx" />
        <Edge id={id} d="M144 256 C190 236, 220 224, 238 222" dash />
        <Line x1={236} y1={216} x2={246} y2={228} c="dx" />
        <Line x1={246} y1={216} x2={236} y2={228} c="dx" />
        <Overlays items={AMBIENT} />
        <Text x={24} y={24} c="al lbl">TENANTS</Text>
        <Text x={350} y={24} c="al lbl">ISOLATED PARTITIONS</Text>
        <Text x={250} y={338} c="al lbl" anchor="middle">POLICY BOUNDARY</Text>
      </svg>
    </div>
  );
}
