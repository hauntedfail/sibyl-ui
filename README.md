# `@hauntedfail/sibyl-ui`

Standalone calm monochrome-first UI framework, Tailwind CSS v4 theme tokens, Radix React primitives, closed layout templates, and Lean 4 formal proofs for Sibyl web applications.

## Exports

- `@hauntedfail/sibyl-ui/tokens`: framework-agnostic color tokens, radii, control heights, and closed UI grammar constants.
- `@hauntedfail/sibyl-ui/styles.css`: framework-agnostic CSS custom properties and Tailwind CSS v4 `@theme inline` definitions (usable in React, SolidJS, or any Tailwind v4 app).
- `@hauntedfail/sibyl-ui/react` (and default `.`): React 19 + Radix UI primitives and closed layout templates (`ConsolePage`, `PortalPage`, `CanvasPage`, `KpiStrip`, `DataPanel`, `DataTable`, `IdentityLabel`, `OwnershipPair`, `SeverityLabel`, `StatusLabel`, `Badge`, `InlineMeter`, `UsageMeter`, `Button`, `Dialog`, `ConfirmDialog`, `DeleteButton`, `Select`, `TabsBar`, `Popover`, `CodeBlock`).

## Verification

```bash
npm run verify:design
npm run typecheck
npm run build
birkin check --run-verify
birkin prove
```
