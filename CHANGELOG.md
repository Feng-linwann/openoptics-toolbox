# Changelog

## Unreleased

- Fix the depth-of-field far limit at the hyperfocal distance when decimal input causes floating-point roundoff. For f = 12 mm, N = 8 and c = 4.8 μm, entering 3762 mm now gives an infinite far limit.
- Add a worked laser triangulation example and a calculation report template.

## v0.1.0 — 2026-12-14

Initial release candidate: eight calculators, three parameter-driven geometry diagrams, local JSON export, Chinese-first responsive interface, model documentation and numerical regression tests. No hardware measurements have been performed.
