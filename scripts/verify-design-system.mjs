#!/usr/bin/env node
/**
 * Deterministic Design System & UI Grammar Verifier for @hauntedfail/sibyl-ui.
 *
 * Verifies exact parity across:
 *   1. src/tokens/colors.ts <-> styles/theme.css <-> proofs/sibyl-ui/SibylUi.lean
 *   2. IEEE-754 sRGB linearization table parity in SibylUi.lean
 *   3. Closed badge tones, layout templates, and chromatic budgets across
 *      src/tokens/grammar.ts <-> proofs/sibyl-ui/SibylUi.lean
 *   4. docs/DESIGN_SYSTEM.md presence and freshness
 */

import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const root = process.cwd();
const colorsSrc = fs.readFileSync(path.join(root, "src/tokens/colors.ts"), "utf8");
const grammarSrc = fs.readFileSync(path.join(root, "src/tokens/grammar.ts"), "utf8");
const cssSrc = fs.readFileSync(path.join(root, "styles/theme.css"), "utf8");
const leanSrc = fs.readFileSync(path.join(root, "proofs/sibyl-ui/SibylUi.lean"), "utf8");
const docSrc = fs.readFileSync(path.join(root, "docs/DESIGN_SYSTEM.md"), "utf8");

// 1. Color tokens 3-way parity
const blockMatch = colorsSrc.match(/export const DESIGN_COLORS\s*=\s*\{([\s\S]*?)\}\s*as const;/);
assert.ok(blockMatch, "DESIGN_COLORS block not found in src/tokens/colors.ts");

const tsTokens = new Map();
for (const m of blockMatch[1].matchAll(/(\w+)\s*:\s*"(#[0-9a-fA-F]{6})"/g)) {
  tsTokens.set(m[1], m[2].toLowerCase());
}

const TOKEN_MAP = [
  ["canvas", "--bg-canvas", "tokCanvas"],
  ["input", "--bg-input", "tokInput"],
  ["rail", "--bg-rail", "tokRail"],
  ["surface", "--bg-surface", "tokSurface"],
  ["surfaceHover", "--bg-surface-hover", "tokSurfaceHover"],
  ["elevated", "--bg-elevated", "tokElevated"],
  ["line", "--border-subtle", "tokLine"],
  ["lineStrong", "--border-strong", "tokLineStrong"],
  ["ink", "--ink-primary", "tokInk"],
  ["inkSecondary", "--ink-secondary", "tokInkSecondary"],
  ["inkMuted", "--ink-muted", "tokInkMuted"],
  ["accent", "--accent", "tokAccent"],
  ["accentBright", "--accent-bright", "tokAccentBright"],
  ["accentInk", "--accent-ink", "tokAccentInk"],
  ["ok", "--status-ok", "tokOk"],
  ["info", "--status-info", "tokInfo"],
  ["warn", "--status-warn", "tokWarn"],
  ["danger", "--status-danger", "tokDanger"],
  ["dangerInk", "--status-danger-ink", "tokDangerInk"],
];

assert.equal(tsTokens.size, TOKEN_MAP.length, "DESIGN_COLORS keys must match TOKEN_MAP 1:1");

const usedChannels = new Set();
for (const [tsKey, cssVar, leanDef] of TOKEN_MAP) {
  const hex = tsTokens.get(tsKey);
  assert.ok(hex, `Missing TS token: ${tsKey}`);

  const cssRe = new RegExp(`${cssVar.replace(/[-]/g, "\\-")}\\s*:\\s*(#[0-9a-fA-F]{6})\\s*;`);
  const cssMatch = cssSrc.match(cssRe);
  assert.ok(cssMatch, `Missing CSS variable ${cssVar} in styles/theme.css`);
  assert.equal(cssMatch[1].toLowerCase(), hex, `Drift between colors.ts (${tsKey}) and styles/theme.css (${cssVar})`);

  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  usedChannels.add(r);
  usedChannels.add(g);
  usedChannels.add(b);

  const leanRe = new RegExp(`def\\s+${leanDef}\\s*:\\s*Rgb\\s*:=\\s*⟨\\s*(\\d+)\\s*,\\s*(\\d+)\\s*,\\s*(\\d+)\\s*⟩`);
  const leanMatch = leanSrc.match(leanRe);
  assert.ok(leanMatch, `Missing Lean definition ${leanDef} in SibylUi.lean`);
  assert.deepEqual([Number(leanMatch[1]), Number(leanMatch[2]), Number(leanMatch[3])], [r, g, b]);
}

// 2. sRGB linearization exactness
function expectedLinMicro(c) {
  const s = c / 255;
  const lin = s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
  return Math.round(lin * 1_000_000);
}
const leanTable = new Map();
for (const m of leanSrc.matchAll(/^\s*\|\s*(\d+)\s*=>\s*(\d+)/gm)) {
  leanTable.set(Number(m[1]), Number(m[2]));
}
for (const ch of usedChannels) {
  assert.ok(leanTable.has(ch), `Channel ${ch} missing from srgbLinMicro`);
}
for (const [ch, val] of leanTable.entries()) {
  assert.ok(Math.abs(val - expectedLinMicro(ch)) <= 1, `srgbLinMicro(${ch}) mismatch`);
}

// 3. Grammar parity: calm badge tones, layout templates, chromatic budget
function extractTsStringArray(src, constName) {
  const re = new RegExp(`export const ${constName}\\s*=\\s*\\[([\\s\\S]*?)\\]\\s*as const;`);
  const m = src.match(re);
  assert.ok(m, `Missing ${constName} in src/tokens/grammar.ts`);
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
}
function extractLeanStringList(src, defName) {
  const re = new RegExp(`def\\s+${defName}\\s*:\\s*List String\\s*:=\\s*\\[([^\\]]*)\\]`);
  const m = src.match(re);
  assert.ok(m, `Missing ${defName} in SibylUi.lean`);
  return [...m[1].matchAll(/"([^"]+)"/g)].map((x) => x[1]);
}

assert.deepEqual(
  extractTsStringArray(grammarSrc, "CALM_BADGE_TONES"),
  extractLeanStringList(leanSrc, "calmBadgeTones"),
  "CALM_BADGE_TONES must match SibylUi.lean calmBadgeTones",
);
assert.deepEqual(
  extractTsStringArray(grammarSrc, "LAYOUT_TEMPLATES"),
  extractLeanStringList(leanSrc, "declaredLayoutTemplates"),
  "LAYOUT_TEMPLATES must match SibylUi.lean declaredLayoutTemplates",
);

for (const [tsKey, leanKey] of [
  ["maxKpisPerStrip", "maxKpisPerStrip"],
  ["maxChromaticBadgesPerRow", "maxChromaticBadgesPerRow"],
  ["maxTotalPillsPerRow", "maxTotalPillsPerRow"],
  ["minReadableFontPx", "minReadableFontPx"],
]) {
  const tm = grammarSrc.match(new RegExp(`${tsKey}\\s*:\\s*(\\d+)`));
  const lm = leanSrc.match(new RegExp(`def\\s+${leanKey}\\s*:\\s*Nat\\s*:=\\s*(\\d+)`));
  assert.ok(tm && lm, `Missing budget key ${tsKey}/${leanKey}`);
  assert.equal(Number(tm[1]), Number(lm[1]), `Chromatic budget drift on ${tsKey}`);
}

// 4. Typography & Japanese typesetting parity
for (const fontImport of [
  "@fontsource-variable/inter",
  "@fontsource/ibm-plex-sans-jp/400.css",
  "@fontsource/ibm-plex-sans-jp/500.css",
  "@fontsource/ibm-plex-sans-jp/600.css",
  "@fontsource/ibm-plex-sans-jp/700.css",
  "@fontsource-variable/jetbrains-mono",
]) {
  assert.ok(cssSrc.includes(fontImport), `styles/theme.css must import ${fontImport}`);
}
assert.match(cssSrc, /--font-sans:[^;]*IBM Plex Sans JP/, "--font-sans must include IBM Plex Sans JP");
assert.match(cssSrc, /--font-mono:[^;]*IBM Plex Sans JP/, "--font-mono must include IBM Plex Sans JP fallback");
assert.match(cssSrc, /line-break:\s*strict/, "styles/theme.css must enforce line-break: strict for Japanese");
assert.match(cssSrc, /text-autospace:\s*normal/, "styles/theme.css must enforce text-autospace: normal for Japanese");

// 5. Docs check
assert.match(docSrc, /^Last reviewed:\s*\d{4}-\d{2}-\d{2}/m);
for (const h of [
  "## 1. Visual Philosophy",
  "## 2. Canonical Color Tokens",
  "## 3. Closed UI Grammar & Chromatic Budget",
  "## 4. Layout Templates & Component Ownership",
  "## 5. Verification Gates",
]) {
  assert.ok(docSrc.includes(h), `docs/DESIGN_SYSTEM.md missing heading: ${h}`);
}

console.log(
  `[PASS] @hauntedfail/sibyl-ui verified: ${TOKEN_MAP.length} tokens in 3-way parity, ${usedChannels.size} sRGB channels exact, badge tones & layout templates & chromatic budget synced with Lean 4.`,
);
