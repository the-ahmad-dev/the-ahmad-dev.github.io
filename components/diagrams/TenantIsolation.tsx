import { useId } from "react";
import { Circle, Edge, Line, Markers, Path, Rect, Text } from "./primitives";

const LANES = [70, 170, 270] as const;

function Marker({ kind, x, y, accent }: { kind: number; x: number; y: number; accent: boolean }) {
  const c = accent ? "de" : "d";
  if (kind === 0) return <Circle x={x} y={y} r={7} c={c} />;
  if (kind === 1) return <Rect x={x - 6} y={y - 6} w={12} h={12} c={c} rx={2} />;
  return <Path d={`M${x} ${y - 8} L${x + 8} ${y + 6} L${x - 8} ${y + 6} Z`} c={c} />;
}

/** Multi-tenant data isolation: tenants, policy boundary with gates, isolated partitions. Synthetic. */
export function TenantIsolation({ className }: { className?: string }) {
  const id = useId();
  return (
    <div className={`dg dg-tenant dg-card ${className ?? ""}`}>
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
        <Text x={24} y={24} c="al lbl">TENANTS</Text>
        <Text x={350} y={24} c="al lbl">ISOLATED PARTITIONS</Text>
        <Text x={250} y={338} c="al lbl" anchor="middle">POLICY BOUNDARY</Text>
      </svg>
    </div>
  );
}
