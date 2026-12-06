# Sibyl UI Design System (`@hauntedfail/sibyl-ui`)

Last reviewed: 2026-12-06

`@hauntedfail/sibyl-ui` is the standalone UI framework for Sibyl web applications. Centralizing tokens, layout templates, calm monochrome-first primitives, and Lean 4 formal proofs into a dedicated package enforces cross-application uniformity at the physical dependency boundary rather than via prose guidelines.

## 1. Visual Philosophy

- **Restrained obsidian operator console**: dark-first monochrome surfaces with a single blue-green accent (`accent` / `accent-bright`).
- **State carries color, chrome does not**: default tags, identity labels, and meters are monochrome (`neutral`). Semantic tint (`warn`, `danger`) appears strictly on genuine thresholds, cautions, or faults.
- **Zero rainbow tag soup**: colorful identity pills (`teal`, `emerald`, `sky`, `amber`, `rose`, `ok`, `info` badge variants) are physically excluded from the component library.
- **Quiet density**: predictable tabular alignment (`tabular-nums`), expandable table rows over stacked cards, and zero manual refresh clutter.

## 2. Canonical Color Tokens

Defined once in `src/tokens/colors.ts`, exposed to Tailwind CSS v4 in `styles/theme.css`, and formally proven in `proofs/sibyl-ui/SibylUi.lean` (monotone surface luminance, WCAG 2.1 AAA >= 7:1 primary/secondary inks, WCAG 2.1 AA >= 4.5:1 muted & status inks, WCAG 1.4.11 >= 3:1 control borders, and >= 1.9:1 structural hairlines).

## 3. Closed UI Grammar & Chromatic Budget

- **Closed badge tones**: `neutral` (default), `accent`, `warn`, `danger`.
- **Identity & severity**: use `IdentityLabel`, `OwnershipPair`, `SeverityLabel`, and `StatusLabel` (plain monochrome typography, zero circular status dots) rather than colored boxes.
- **Chromatic budget**: at most `1` chromatic badge per table row, at most `2` total pills per table row, at most `4` KPIs per `KpiStrip`, and minimum readable font size `12px`.
- **Self-hosted EN + JA + Mono typography**: `styles/theme.css` bundles `@fontsource-variable/inter`, `@fontsource/ibm-plex-sans-jp` (`400`, `500`, `600`, `700` to prevent synthetic CJK bolding), and `@fontsource-variable/jetbrains-mono`, including `"IBM Plex Sans JP"` fallback in both `--font-sans` and `--font-mono`. `:lang(ja)` enables `line-break: strict` and `text-autospace: normal`; proportional metrics (`font-feature-settings: "palt" 1`) and `word-break: auto-phrase` are restricted strictly to headings (`h1`–`h3`).

## 4. Layout Templates & Component Ownership

Every consuming application composes pages exclusively from the closed layout template set:

- `ConsolePage`: standard operator console page (`PageHeader` + optional `InlineNotice`, toolbar/tabs, `KpiStrip`, and `DataPanel` / table content).
- `PortalPage`: self-service portal surface.
- `CanvasPage`: interactive graph/topology workspace.

Consuming applications must not define competing `components/ui/**` primitives.

## 5. Verification Gates

1. `npm run verify:design`: verifies 3-way token parity (`TS <-> CSS <-> Lean 4`), exact WCAG 2.1 sRGB linearization, and UI grammar parity.
2. `npm run typecheck` and `npm run build`: compiles strict TypeScript declarations and ESM outputs.
3. `birkin check --run-verify` and `birkin prove`: verifies architecture layer DAG, static invariants, and all 11 Lean 4 theorems in `proofs/sibyl-ui/SibylUi.lean` with zero `sorry` and standard axioms only.
