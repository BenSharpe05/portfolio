/**
 * The example curve on the Maths IA page: a cubic Bézier curve (four control
 * points), drawn in a 340 × 300 box with y pointing down, as on screen.
 * Chosen as an S shape on a slant, where the usual upright box wastes the most space.
 * The page's "61% less space" stat comes from this curve (see docs/projects/maths-ia.md).
 */
import type { Pt } from '../../components/demos/bezier-box/geometry';

export const VIEW = { w: 340, h: 300 };

export const CURVE: [Pt, Pt, Pt, Pt] = [
  [60, 250],
  [30, 60],
  [310, 240],
  [280, 50],
];
