/**
 * Where each point in the hero goes for each interest.
 * Positions run from 0 to 1 across the drawing area. Colours are indexes
 * into `palette`. Nothing here represents real data.
 */
export type ShapeName = "network" | "clusters" | "bars" | "pipeline" | "code" | "mail";
export type Target = { x: number; y: number; c: number; r: number };
export type Shape = {
  /** `t` is time in seconds, used by the shapes that keep flowing. */
  at: (i: number, t: number, out: Target) => void;
  lines: [number, number, number, number][];
  /** True when points keep travelling after they arrive. */
  flows: boolean;
};

export const palette = ["#5cc8c2", "#a3adf7", "#f2b84b", "#f08a6b", "#9bd07a", "#7f97ac", "#f09ab8"];

/** Same "random" numbers on every visit, so the drawing is stable. */
const rand = (seed: number) => {
  const s = Math.sin(seed * 127.1 + 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const gauss = (s: number) => (rand(s) + rand(s + 0.31) + rand(s + 0.77) - 1.5) / 1.5;
const smooth = (a: number, b: number, v: number) => {
  const k = Math.min(1, Math.max(0, (v - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

function network(n: number): Shape {
  const layers = [4, 6, 6, 3];
  const nodes = layers.map((count, l) =>
    Array.from({ length: count }, (_, k) => ({
      x: 0.06 + (l / (layers.length - 1)) * 0.88,
      y: 0.5 + (k - (count - 1) / 2) * 0.155,
    })),
  );
  const lines: Shape["lines"] = [];
  for (let l = 0; l < nodes.length - 1; l++)
    for (const a of nodes[l]) for (const b of nodes[l + 1]) lines.push([a.x, a.y, b.x, b.y]);
  const all = nodes.flatMap((layer, l) => layer.map((p) => ({ ...p, l })));
  const inNodes = Math.floor(n * 0.72);
  return {
    lines,
    flows: true,
    at(i, t, out) {
      if (i < inNodes) {
        const node = all[i % all.length];
        const k = Math.floor(i / all.length);
        const a = k * 2.399;
        const r = 0.0052 * Math.sqrt(k) * Math.sqrt(640 / n);
        out.x = node.x + Math.cos(a) * r;
        out.y = node.y + Math.sin(a) * r;
        out.c = [0, 1, 1, 2][node.l];
        out.r = 1;
      } else {
        const e = lines[Math.floor(rand(i) * lines.length)];
        const k = (rand(i + 9) + t * (0.12 + rand(i + 5) * 0.12)) % 1;
        out.x = e[0] + (e[2] - e[0]) * k;
        out.y = e[1] + (e[3] - e[1]) * k;
        out.c = 0;
        out.r = 0.8;
      }
    },
  };
}

function clusters(n: number): Shape {
  const centres = [
    [0.24, 0.26, 0.15, 0],
    [0.7, 0.22, 0.12, 1],
    [0.34, 0.74, 0.13, 2],
    [0.78, 0.68, 0.17, 6],
  ];
  return {
    lines: [],
    flows: false,
    at(i, _t, out) {
      const [cx, cy, s, c] = centres[i % 4];
      const stray = rand(i + 3) > 0.94;
      out.x = stray ? rand(i + 1) : cx + gauss(i) * s;
      out.y = stray ? rand(i + 2) : cy + gauss(i + n) * s;
      out.c = stray ? 5 : c;
      out.r = 1;
    },
  };
}

function bars(n: number): Shape {
  const heights = [0.3, 0.38, 0.34, 0.5, 0.46, 0.6, 0.55, 0.72, 0.8, 0.74, 0.9, 1];
  const perRow = n > 400 ? 4 : 3;
  const total = heights.reduce((a, b) => a + b, 0);
  const slots: { x: number; y: number; top: boolean }[] = [];
  heights.forEach((h, b) => {
    const count = Math.floor((h / total) * n);
    const rows = Math.max(1, Math.floor(count / perRow));
    for (let k = 0; k < rows * perRow; k++) {
      const row = Math.floor(k / perRow);
      slots.push({
        x: 0.03 + b * 0.081 + (k % perRow) * (0.05 / (perRow - 1)),
        y: 0.94 - (row / rows) * h * 0.84,
        top: row >= rows - 2,
      });
    }
  });
  return {
    lines: [],
    flows: false,
    at(i, _t, out) {
      const s = slots[i % slots.length];
      out.x = s.x;
      out.y = s.y;
      out.c = s.top ? 2 : 5;
      out.r = s.top ? 1.15 : 0.9;
    },
  };
}

function pipeline(): Shape {
  const lanes = 5;
  return {
    lines: [],
    flows: true,
    at(i, t, out) {
      const lane = i % lanes;
      const x = (rand(i) + t * (0.045 + rand(i + 4) * 0.02)) % 1;
      const messy = 0.04 + rand(i + 2) * 0.92;
      const tidy = 0.5 + (lane - (lanes - 1) / 2) * 0.17;
      const squeeze = 0.5 + (lane - (lanes - 1) / 2) * 0.03;
      const k = smooth(0.18, 0.46, x);
      const open = smooth(0.54, 0.76, x);
      out.x = x;
      out.y = (messy * (1 - k) + squeeze * k) * (1 - open) + tidy * open;
      out.c = x < 0.42 ? 5 : [3, 2, 0, 1, 4][lane];
      out.r = 1;
    },
  };
}

function code(n: number): Shape {
  // indent, then token lengths and colours, like lines in an editor
  const rows: [number, [number, number][]][] = [
    [0, [[4, 1], [9, 2], [6, 5]]],
    [1, [[7, 5], [2, 3], [12, 4]]],
    [1, [[4, 1], [6, 5], [3, 1], [8, 5]]],
    [2, [[9, 2], [7, 5]]],
    [2, [[5, 5], [2, 3], [10, 0]]],
    [3, [[8, 2], [9, 4]]],
    [1, [[7, 1], [11, 5]]],
    [0, []],
    [0, [[4, 1], [6, 2], [10, 5]]],
    [1, [[8, 5], [2, 3], [7, 0], [5, 5]]],
    [1, [[7, 1], [6, 5]]],
  ];
  const slots: Target[] = [];
  rows.forEach(([indent, tokens], r) => {
    let col = indent * 3;
    for (const [len, c] of tokens) {
      for (let k = 0; k < len; k++) slots.push({ x: 0.04 + (col + k) * 0.029, y: 0.08 + r * 0.084, c, r: 1.05 });
      col += len + 1;
    }
  });
  const copies = Math.max(1, Math.ceil(n / slots.length));
  return {
    lines: [],
    flows: false,
    at(i, _t, out) {
      const s = slots[i % slots.length];
      const layer = Math.floor(i / slots.length);
      out.x = s.x + (copies > 1 ? (layer % 2) * 0.0125 : 0);
      out.y = s.y + (layer > 1 ? 0.016 : 0);
      out.c = s.c;
      out.r = s.r;
    },
  };
}

/** An envelope, used beside the contact details. */
function mail(): Shape {
  const edges: [number, number, number, number, number][] = [
    [0.08, 0.22, 0.92, 0.22, 1],
    [0.92, 0.22, 0.92, 0.8, 1],
    [0.92, 0.8, 0.08, 0.8, 1],
    [0.08, 0.8, 0.08, 0.22, 1],
    [0.08, 0.22, 0.5, 0.56, 2],
    [0.5, 0.56, 0.92, 0.22, 2],
    [0.08, 0.8, 0.38, 0.47, 5],
    [0.92, 0.8, 0.62, 0.47, 5],
  ];
  const lengths = edges.map(([a, b, c, d]) => Math.hypot(c - a, d - b));
  const total = lengths.reduce((a, b) => a + b, 0);
  return {
    lines: [],
    flows: false,
    at(i, _t, out) {
      let k = rand(i) * total;
      let e = 0;
      while (e < edges.length - 1 && k > lengths[e]) k -= lengths[e++];
      const [a, b, c, d, colour] = edges[e];
      const p = k / lengths[e];
      out.x = a + (c - a) * p + gauss(i + 40) * 0.008;
      out.y = b + (d - b) * p + gauss(i + 90) * 0.01;
      out.c = colour === 2 ? 2 : colour === 5 ? 5 : 0;
      out.r = 1;
    },
  };
}

export const buildShapes = (n: number): Record<ShapeName, Shape> => ({
  network: network(n),
  clusters: clusters(n),
  bars: bars(n),
  pipeline: pipeline(),
  code: code(n),
  mail: mail(),
});
