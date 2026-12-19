# Maths IA: Smallest box around a curve

IB Diploma Maths (Analysis and Approaches HL) internal assessment, May 2023: "How can the
bounding box of the Bézier curve be optimised for area?" Source: Ben's IA PDF (project files,
`Projects/Maths AI/Maths IA.pdf`). Page built 2026-12-19.

## Decisions (Ben)

- Year 2023 (confirmed). Grade not shown. Teacher and school not named.
- The image-to-Bézier Desmos program may be mentioned ("Behind the project").
- Don't publish the candidate code from the PDF's cover.

## The middle

- **Overview** (`demos/bezier-box/BoxSteps.astro`): the method in three cards on one curve:
  find the edges, draw the upright box, turn it and keep the smallest.
- **Demo** (`demos/bezier-box/BoxDemo.astro`): the IA's method running live for a cubic curve.
  "Turn the box" sweeps a full turn while the area-vs-angle graph draws, then settles on the
  minimum. The four handles can be dragged (or moved with arrow keys).
- **Maths** (`demos/bezier-box/geometry.ts`): exact extremes from the derivative (quadratic
  formula), area sampled every 0.5°, then golden-section search. Shared by all three parts.
- **Example curve** (`src/data/maths-ia/curve.ts`): an S shape on a slant. The "61% less" stat
  is this curve's saving (upright box area 100%, smallest 39%, at 59°). If the curve changes,
  update `stat`, `stats` and `note` in the project file and remake the social card.
