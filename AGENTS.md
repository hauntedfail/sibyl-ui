# Sibyl UI Agent Orientation

- Package: `@hauntedfail/sibyl-ui` — standalone UI library and design-system proof authority for Sibyl web apps.
- Layers: `tokens` (`src/tokens/**`, `src/utils/**`) -> `react` (`src/react/**`) -> `entry` (`src/index.ts`).
- Design specification: [docs/DESIGN_SYSTEM.md](docs/DESIGN_SYSTEM.md).
- Formal Lean 4 proofs: [proofs/sibyl-ui/SibylUi.lean](proofs/sibyl-ui/SibylUi.lean).
- Required checks before commit: `npm run verify:design`, `npm run typecheck`, `npm run build`, `birkin check --run-verify`, `birkin prove`, `birkin receipt verify --require check,verify,prove --require-clean`.
