/**
 * The maths of the Maths IA, for a cubic Bézier curve (the most common kind).
 * Shared by the overview picture (worked out at build time) and the demo
 * (worked out again in the browser as the visitor drags the curve).
 *
 * The IA's method, step by step:
 *  1. The derivative of a Bézier curve is itself a Bézier curve, one degree lower,
 *     with control points n(P[i+1] - P[i]). For a cubic, setting it to zero is a
 *     quadratic equation, solved with the quadratic formula: those values of t
 *     (plus the two ends) are where the curve reaches its left, right, top and bottom.
 *  2. Those four points give the usual upright box.
 *  3. Turn the curve by an angle θ (rotation matrix) and repeat: the area of that
 *     box is a function of θ. Its lowest point over a full turn is the smallest box.
 */
export type Pt = [number, number];
export type Cubic = [Pt, Pt, Pt, Pt];

/** The point at t (0 to 1) along the curve. */
export function at(c: Cubic, t: number): Pt {
  const m = 1 - t;
  const a = m * m * m, b = 3 * m * m * t, d = 3 * m * t * t, e = t * t * t;
  return [
    a * c[0][0] + b * c[1][0] + d * c[2][0] + e * c[3][0],
    a * c[0][1] + b * c[1][1] + d * c[2][1] + e * c[3][1],
  ];
}

/** Values of t in (0, 1) where one coordinate (k = 0 for x, 1 for y) stops rising or falling. */
function turningPoints(c: Cubic, k: 0 | 1): number[] {
  // Derivative's control points (the IA's "control point property"), without the factor 3
  const q0 = c[1][k] - c[0][k];
  const q1 = c[2][k] - c[1][k];
  const q2 = c[3][k] - c[2][k];
  // q0(1-t)^2 + 2 q1 (1-t) t + q2 t^2 = a t^2 + b t + q0
  const a = q0 - 2 * q1 + q2;
  const b = 2 * (q1 - q0);
  const roots: number[] = [];
  if (Math.abs(a) < 1e-9) {
    if (Math.abs(b) > 1e-9) roots.push(-q0 / b);
  } else {
    const disc = b * b - 4 * a * q0;
    if (disc >= 0) {
      const s = Math.sqrt(disc);
      roots.push((-b + s) / (2 * a), (-b - s) / (2 * a));
    }
  }
  return roots.filter((t) => t > 0 && t < 1);
}

/** Turn every control point by θ (radians) about the origin. */
function turn(c: Cubic, th: number): Cubic {
  const cs = Math.cos(th), sn = Math.sin(th);
  return c.map(([x, y]) => [cs * x + sn * y, -sn * x + cs * y]) as Cubic;
}

export interface Box {
  /** Angle the box is turned by, in radians. */
  angle: number;
  area: number;
  /** The four corners, in drawing order. */
  corners: [Pt, Pt, Pt, Pt];
  /** Where the curve touches the box: its left, right, top and bottom points. */
  touches: Pt[];
}

/** The box around the curve when the box is turned by θ. */
export function boxAt(c: Cubic, th: number): Box {
  const r = turn(c, th);
  let lo: Pt = [Infinity, Infinity], hi: Pt = [-Infinity, -Infinity];
  const tAt: [number, number, number, number] = [0, 0, 0, 0]; // t of min x, max x, min y, max y
  for (const k of [0, 1] as const) {
    for (const t of [0, 1, ...turningPoints(r, k)]) {
      const v = at(r, t)[k];
      if (v < lo[k]) { lo[k] = v; tAt[k * 2] = t; }
      if (v > hi[k]) { hi[k] = v; tAt[k * 2 + 1] = t; }
    }
  }
  const cs = Math.cos(th), sn = Math.sin(th);
  // Turn a point from the box's own frame back to the page
  const back = ([u, v]: Pt): Pt => [cs * u - sn * v, sn * u + cs * v];
  return {
    angle: th,
    area: (hi[0] - lo[0]) * (hi[1] - lo[1]),
    corners: [back([lo[0], lo[1]]), back([hi[0], lo[1]]), back([hi[0], hi[1]]), back([lo[0], hi[1]])],
    touches: tAt.map((t) => at(c, t)),
  };
}

/** Box area for every half degree of a full turn (721 values, 0° to 360°). */
export function sweep(c: Cubic): number[] {
  return Array.from({ length: 721 }, (_, i) => boxAt(c, ((i / 2) * Math.PI) / 180).area);
}

/** The smallest box over a full turn: the best half degree, then narrowed down further. */
export function smallest(c: Cubic, areas = sweep(c)): Box {
  let best = 0;
  const min = Math.min(...areas);
  // The area repeats every quarter turn: take the first angle that reaches the minimum
  best = areas.findIndex((a) => a <= min * (1 + 1e-6));
  let lo = ((best - 1) / 2) * (Math.PI / 180), hi = ((best + 1) / 2) * (Math.PI / 180);
  // Golden-section search between the neighbours
  const g = (Math.sqrt(5) - 1) / 2;
  for (let n = 0; n < 40; n++) {
    const m1 = hi - g * (hi - lo), m2 = lo + g * (hi - lo);
    if (boxAt(c, m1).area < boxAt(c, m2).area) hi = m2; else lo = m1;
  }
  const th = (((lo + hi) / 2) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
  return boxAt(c, th);
}

/** SVG path data for the curve. */
export const curvePath = (c: Cubic) =>
  `M${c[0].join(' ')}C${c[1].join(' ')} ${c[2].join(' ')} ${c[3].join(' ')}`;

/** SVG points list for a box. */
export const boxPoints = (b: Box) => b.corners.map((p) => p.map((v) => v.toFixed(1)).join(',')).join(' ');

/** SVG path data for the two handle stems (each end to its own handle), as in drawing apps. */
export const stems = (c: Cubic) => `M${c[0].join(' ')}L${c[1].join(' ')}M${c[3].join(' ')}L${c[2].join(' ')}`;
