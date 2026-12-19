---
title: Smallest box around a curve
outcome: Worked out the maths for the tightest box around any curve a computer draws
intro: "Games check if two things collide using boxes around them. I worked out the maths for the smallest box that fits round any curve a computer draws."
year: 2023
type: School
order: 80
status: live
stat:
  value: 61% less
  label: wasted space than the usual box
preview:
  kind: bezier-box
  caption: "The usual upright box (dashed) and the smallest one (solid): 61% less space."
stats:
  - { value: "61% less", label: "space than the upright box" }
  - { value: "360°", label: "every angle tested" }
  - { value: "Any curve", label: "one method for every Bézier curve" }
tags: [Calculus, Optimisation, Bézier curves, Rotation matrices, Desmos]
client:
  name: IB Diploma
  about: my maths internal assessment (Analysis and Approaches, Higher Level)
build:
  items:
    - { label: "The curve", text: "Bézier curves draw most curves on a screen, from fonts to game objects. Each is set by a few control points; the IA covers every degree, not just the common cubic." }
    - { label: "Finding the edges", text: "Rewriting the derivative in Bernstein form shows it is itself a Bézier curve one degree lower, with control points n(Pᵢ₊₁ − Pᵢ). Setting it to zero gives the curve's extremes: a linear equation for quadratics, the quadratic formula for cubics." }
    - { label: "Higher degrees", text: "Quartics need a cubic solver (Cardano's method). From degree five up there is no formula (Abel–Ruffini), so the roots must be found numerically, e.g. with Newton–Raphson." }
    - { label: "Optimising", text: "Move the curve to the origin, turn it with a rotation matrix, and find the box again. That gives the box's area as a function of the angle; its minimum over a full turn is the smallest box." }
    - { label: "Tools", text: "All graphs in the IA were made in Desmos. The demo on this page runs the same method for cubic curves in TypeScript, in your browser." }
role:
  title: IB Diploma internal assessment
  summary: "A 20-page solo maths investigation in my last year of school."
  points:
    - { title: "Where it started", text: "Making my first game in Unity, I came across Bézier curves and was hooked. Games test collisions with boxes because boxes are quick to check, so a tighter box means fewer false hits." }
    - { title: "Already a hobby", text: "Before the IA I'd used them in my own projects, including a program that turns a picture into Bézier curves so a graphing calculator (Desmos) can draw it." }
    - { title: "A wrong turn", text: "My first derivative looked finished but made the edges hard to find. Going back and rewriting it showed the derivative is itself a Bézier curve, and everything after that fell into place." }
    - { title: "My own method", text: "The sources I found only approximated the smallest box, so turning the box through every angle and keeping the smallest is my own approach." }
    - { title: "Looking back", text: "Rotating about the curve's centre would have saved a step. Next time, I'd compare my method against faster ones, such as using eigenvectors." }
  skills: [Independent research, Problem solving, Mathematical writing]
demo:
  kind: bezier-box
  title: See it work
  caption: "Press Turn the box to try every angle. Drag the round handles to make your own curve."
note: "The demo re-runs the IA's method live for cubic curves, the most common kind. The 61% is for the example curve; how much a turned box saves depends on the curve's shape."
---
