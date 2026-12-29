import type { CoverId } from "@/types/content";

/**
 * Drawn covers for projects without their own thumbnail. They illustrate the
 * idea of a project and never show real results.
 */
const INK = "#17304a";
const SOFT = "#3a5878";
const r1 = (n: number) => Math.round(n * 10) / 10;
const rand = (s: number) => {
  const v = Math.sin(s * 91.7 + 13.3) * 43758.5453;
  return v - Math.floor(v);
};
const path = (pts: [number, number][]) => pts.map(([x, y], i) => `${i ? "L" : "M"}${r1(x)} ${r1(y)}`).join("");
/** Position in the drawing order, read by the cover animations in globals.css */
const bit = (i: number) => ({ className: "bit", style: { "--i": i } as React.CSSProperties });
type Art = (c: string) => React.ReactNode;

/** How each cover appears: bits popping in, bars growing, or a wipe across. */
const motionOf: Record<CoverId, "pop" | "grow" | "wipe"> = {
  retention: "pop",
  inventory: "wipe",
  traffic: "wipe",
  labels: "pop",
  histogram: "grow",
  tamper: "pop",
  bars: "grow",
  network: "pop",
  pipeline: "pop",
  code: "wipe",
};

const art: Record<CoverId, Art> = {
  // Groups of customers shrinking month by month
  retention: (c) =>
    Array.from({ length: 8 }, (_, row) =>
      Array.from({ length: 10 - row }, (_, col) => (
        <rect
          key={`${row}-${col}`}
          {...bit(col * 5 + row * 3)}
          x={52 + col * 54}
          y={42 + row * 40}
          width={46}
          height={32}
          rx={4}
          fill={c}
          fillOpacity={r1(Math.max(0.1, (col === 0 ? 1 : 0.62 - col * 0.055) + (rand(row * 11 + col) - 0.5) * 0.18) * 10) / 10}
        />
      )),
    ),
  // Stock falls, crosses the reorder line, and is topped up
  inventory: (c) => {
    const pts: [number, number][] = [];
    [0, 1, 2, 3].forEach((k) => {
      const x = 50 + k * 138;
      const dip = [292, 316, 284, 306][k];
      pts.push([x, 84], [x + 40, 142], [x + 72, 178], [x + 112, 248], [x + 138, dip]);
    });
    return (
      <>
        <path d={`${path(pts)}L602 350L50 350Z`} fill={c} opacity={0.16} />
        <path d={path(pts)} fill="none" stroke={c} strokeWidth={5} strokeLinejoin="round" />
        <path d="M50 240H602" stroke="#eef3f3" strokeWidth={2.5} strokeDasharray="3 11" strokeLinecap="round" />
        {[158, 296, 434, 572].map((x) => (
          <circle key={x} cx={x} cy={240} r={9} fill={INK} stroke="#eef3f3" strokeWidth={3} />
        ))}
      </>
    );
  },
  // Morning and evening peaks, with a widening forecast at the end
  traffic: (c) => {
    const y = (x: number) =>
      320 - 210 * Math.exp(-(((x % 200) - 62) ** 2) / 700) - 235 * Math.exp(-(((x % 200) - 134) ** 2) / 900);
    const past = Array.from({ length: 86 }, (_, i) => [i * 5, y(i * 5)] as [number, number]);
    const next = Array.from({ length: 44 }, (_, i) => [425 + i * 5, y(425 + i * 5)] as [number, number]);
    const up = next.map(([x, v]) => [x, v - (x - 425) * 0.19] as [number, number]);
    const down = next.map(([x, v]) => [x, v + (x - 425) * 0.19] as [number, number]).reverse();
    return (
      <>
        <path d={`${path([...up, ...down])}Z`} fill="#a3adf7" opacity={0.25} />
        <path d={path(past)} fill="none" stroke={c} strokeWidth={5} />
        <path d={path(next)} fill="none" stroke="#a3adf7" strokeWidth={5} strokeDasharray="2 12" strokeLinecap="round" />
      </>
    );
  },
  // Lines of comments, each with six yes-or-no labels
  labels: (c) =>
    Array.from({ length: 7 }, (_, row) => (
      <g key={row}>
        <rect x={50} y={52 + row * 46} width={140 + rand(row + 2) * 130} height={14} rx={7} fill={SOFT} />
        {Array.from({ length: 6 }, (_, k) => {
          const on = rand(row * 7 + k * 3) > 0.7;
          return (
            <circle key={k} {...bit(row * 9 + k * 4)} cx={360 + k * 46} cy={59 + row * 46} r={13} fill={on ? c : "none"} stroke={on ? c : SOFT} strokeWidth={3} />
          );
        })}
      </g>
    )),
  // Two overlapping colour histograms
  histogram: (c) =>
    Array.from({ length: 30 }, (_, i) => {
      const a = 235 * Math.exp(-((i - 9) ** 2) / 26);
      const b = 190 * Math.exp(-((i - 20) ** 2) / 34);
      return (
        <g key={i} {...bit(i)}>
          <rect x={r1(48 + i * 18.4)} y={r1(338 - a - 8)} width={14} height={r1(a + 8)} rx={2} fill={c} opacity={0.9} />
          <rect x={r1(48 + i * 18.4)} y={r1(338 - b - 8)} width={14} height={r1(b + 8)} rx={2} fill="#f2b84b" opacity={0.6} />
        </g>
      );
    }),
  // A calm image grid with one patch that reacts differently
  tamper: (c) =>
    Array.from({ length: 10 * 17 }, (_, i) => {
      const x = i % 17;
      const y = Math.floor(i / 17);
      const odd = (x - 11) ** 2 / 9 + (y - 4) ** 2 / 6 < 1;
      return (
        <rect
          key={i}
          {...bit(odd ? 70 + ((x + y) % 7) * 6 : x + y)}
          x={48 + x * 32.6}
          y={36 + y * 33}
          width={28}
          height={28}
          rx={3}
          fill={odd ? c : SOFT}
          fillOpacity={r1((odd ? 0.55 + rand(i) * 0.45 : 0.14 + rand(i) * 0.24) * 100) / 100}
        />
      );
    }),
  bars: (c) =>
    [90, 130, 112, 170, 150, 205, 190, 240, 268].map((h, i) => (
      <rect key={i} {...bit(i * 2)} x={54 + i * 61} y={340 - h} width={44} height={h} rx={4} fill={i > 6 ? c : SOFT} />
    )),
  network: (c) => {
    const layers = [3, 5, 5, 2].map((n, l) => Array.from({ length: n }, (_, k) => [90 + l * 156, 200 + (k - (n - 1) / 2) * 66]));
    return (
      <>
        {layers.slice(0, -1).flatMap((a, l) =>
          a.flatMap((p, i) => layers[l + 1].map((q, j) => <path key={`${l}${i}${j}`} d={`M${p[0]} ${p[1]}L${q[0]} ${q[1]}`} stroke={SOFT} strokeWidth={1.5} />)),
        )}
        {layers.flat().map(([x, y], i) => (
          <circle key={i} {...bit(i * 6)} cx={x} cy={y} r={15} fill={c} />
        ))}
      </>
    );
  },
  pipeline: (c) =>
    Array.from({ length: 150 }, (_, i) => {
      const x = rand(i);
      const k = Math.min(1, Math.max(0, (x - 0.3) / 0.35));
      const y = (40 + rand(i + 200) * 320) * (1 - k) + (80 + (i % 5) * 60) * k;
      return <circle key={i} {...bit(Math.round(x * 90))} cx={r1(50 + x * 550)} cy={r1(y)} r={6} fill={k > 0.9 ? c : SOFT} />;
    }),
  code: (c) =>
    [[0, 90, 150], [1, 180, 70], [1, 60, 210], [2, 150, 90], [2, 90, 60], [1, 120, 130], [0, 60, 0]].map(([d, a, b], i) => (
      <g key={i}>
        <rect x={60 + d * 44} y={54 + i * 44} width={a} height={18} rx={9} fill={i % 2 ? SOFT : c} />
        {b > 0 && <rect x={74 + d * 44 + a} y={54 + i * 44} width={b} height={18} rx={9} fill={SOFT} />}
      </g>
    )),
};

export function CoverArt({ cover, color }: { cover: CoverId; color: string }) {
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid slice" className="block size-full" aria-hidden>
      <rect width={640} height={400} fill={INK} />
      <g className={`art art-${motionOf[cover]}`}>{art[cover](color)}</g>
    </svg>
  );
}
