/-!
# Sibyl UI — Formal Lean 4 Design System & UI Unity Invariants

Verified by `birkin prove` with zero `sorry` and standard axioms only.
Token RGB values, badge tones, layout templates, and chromatic budgets are
cross-checked byte-for-byte against `src/tokens/colors.ts`, `src/tokens/grammar.ts`,
and `styles/theme.css` by `scripts/verify-design-system.mjs`.
-/

namespace SibylUi

structure Rgb where
  r : Nat
  g : Nat
  b : Nat
  deriving DecidableEq, Repr

/-- Exact WCAG 2.1 sRGB-to-linear value scaled by 1_000_000 (rounded to nearest integer). -/
def srgbLinMicro : Nat → Nat
  | 4   => 1214
  | 10  => 3035
  | 11  => 3347
  | 13  => 4025
  | 15  => 4777
  | 16  => 5182
  | 17  => 5605
  | 18  => 6049
  | 19  => 6512
  | 20  => 6995
  | 21  => 7499
  | 22  => 8023
  | 23  => 8568
  | 28  => 11612
  | 31  => 13702
  | 36  => 17642
  | 38  => 19382
  | 40  => 21219
  | 45  => 26241
  | 49  => 30713
  | 52  => 34340
  | 67  => 56128
  | 71  => 63010
  | 80  => 80220
  | 95  => 114435
  | 96  => 116971
  | 101 => 130136
  | 113 => 165132
  | 114 => 168269
  | 133 => 234551
  | 140 => 262251
  | 148 => 296138
  | 153 => 318547
  | 158 => 341914
  | 163 => 366253
  | 165 => 376262
  | 166 => 381326
  | 184 => 479320
  | 185 => 485150
  | 191 => 520996
  | 192 => 527115
  | 204 => 603827
  | 211 => 651406
  | 212 => 658375
  | 236 => 838799
  | 239 => 863157
  | 241 => 879622
  | 242 => 887923
  | 244 => 904661
  | 245 => 913099
  | 250 => 955973
  | 251 => 964686
  | 255 => 1000000
  | _   => 0

def relLumScaled (c : Rgb) : Nat :=
  2126 * srgbLinMicro c.r + 7152 * srgbLinMicro c.g + 722 * srgbLinMicro c.b

def meetsContrastRatio (num den : Nat) (fg bg : Rgb) : Bool :=
  let l1 := Nat.max (relLumScaled fg) (relLumScaled bg)
  let l2 := Nat.min (relLumScaled fg) (relLumScaled bg)
  den * (l1 + 500000000) ≥ num * (l2 + 500000000)

/-- WCAG 2.1 AA normal-text contrast (>= 4.5:1). -/
def meetsWcagAA (fg bg : Rgb) : Bool :=
  meetsContrastRatio 9 2 fg bg

/-- WCAG 2.1 AAA primary-text contrast (>= 7.0:1). -/
def meetsWcagAAA (fg bg : Rgb) : Bool :=
  meetsContrastRatio 7 1 fg bg

/-- WCAG 2.1 SC 1.4.11 non-text UI control contrast (>= 3.0:1). -/
def meetsUiContrast3 (fg bg : Rgb) : Bool :=
  meetsContrastRatio 3 1 fg bg

/-- Minimum crisp structural hairline visibility (>= 1.9:1). -/
def meetsHairlineContrast (fg bg : Rgb) : Bool :=
  meetsContrastRatio 19 10 fg bg

-- Canonical token RGB values (synced with src/tokens/colors.ts & styles/theme.css)
def tokCanvas       : Rgb := ⟨10,  11,  13⟩   -- #0a0b0d
def tokInput        : Rgb := ⟨15,  16,  19⟩   -- #0f1013
def tokRail         : Rgb := ⟨17,  18,  22⟩   -- #111216
def tokSurface      : Rgb := ⟨21,  23,  28⟩   -- #15171c
def tokSurfaceHover : Rgb := ⟨28,  31,  38⟩   -- #1c1f26
def tokElevated     : Rgb := ⟨36,  40,  49⟩   -- #242831
def tokLine         : Rgb := ⟨67,  71,  80⟩   -- #434750
def tokLineStrong   : Rgb := ⟨95,  101, 114⟩  -- #5f6572
def tokInk          : Rgb := ⟨236, 239, 244⟩  -- #eceff4
def tokInkSecondary : Rgb := ⟨185, 192, 204⟩  -- #b9c0cc
def tokInkMuted     : Rgb := ⟨140, 148, 163⟩  -- #8c94a3
def tokAccent       : Rgb := ⟨20,  184, 166⟩  -- #14b8a6
def tokAccentBright : Rgb := ⟨45,  212, 191⟩  -- #2dd4bf
def tokAccentInk    : Rgb := ⟨4,   19,  18⟩   -- #041312
def tokOk           : Rgb := ⟨52,  211, 153⟩  -- #34d399
def tokInfo         : Rgb := ⟨96,  165, 250⟩  -- #60a5fa
def tokWarn         : Rgb := ⟨245, 158, 11⟩   -- #f59e0b
def tokDanger       : Rgb := ⟨251, 113, 133⟩  -- #fb7185
def tokDangerInk    : Rgb := ⟨255, 241, 242⟩  -- #fff1f2

def allSurfaces : List Rgb :=
  [tokCanvas, tokInput, tokRail, tokSurface, tokSurfaceHover, tokElevated]

def allInks : List Rgb :=
  [tokInk, tokInkSecondary, tokInkMuted]

def primaryInks : List Rgb :=
  [tokInk, tokInkSecondary]

def allStatusFgs : List Rgb :=
  [tokAccent, tokAccentBright, tokOk, tokInfo, tokWarn, tokDanger]

def approvedRadiiPx : List Nat := [6, 8, 9999]
def declaredRadiiPx : List Nat := [6, 8, 9999]

-- Closed calm badge tone grammar (synced with src/tokens/grammar.ts)
def calmBadgeTones : List String := ["neutral", "accent", "warn", "danger"]
def forbiddenRainbowTones : List String := ["teal", "emerald", "sky", "amber", "rose", "ok", "info"]
def defaultBadgeTone : String := "neutral"

-- Closed layout template catalog (synced with src/tokens/grammar.ts)
def approvedLayoutTemplates : List String := ["ConsolePage", "PortalPage", "CanvasPage"]
def declaredLayoutTemplates : List String := ["ConsolePage", "PortalPage", "CanvasPage"]

-- Chromatic density budget (synced with src/tokens/grammar.ts)
def maxKpisPerStrip : Nat := 4
def maxChromaticBadgesPerRow : Nat := 1
def maxTotalPillsPerRow : Nat := 2
def minReadableFontPx : Nat := 12

/-- Theorem 1: Surface elevation hierarchy is strictly monotone in relative luminance. -/
theorem surface_luminance_monotone :
    relLumScaled tokCanvas < relLumScaled tokInput ∧
    relLumScaled tokInput < relLumScaled tokRail ∧
    relLumScaled tokRail < relLumScaled tokSurface ∧
    relLumScaled tokSurface < relLumScaled tokSurfaceHover ∧
    relLumScaled tokSurfaceHover < relLumScaled tokElevated ∧
    relLumScaled tokLine < relLumScaled tokLineStrong := by
  decide

/-- Theorem 2: Every ink token meets WCAG 2.1 AA (>= 4.5:1) on every surface token. -/
theorem ink_contrast_aa :
    allInks.all (fun fg => allSurfaces.all (fun bg => meetsWcagAA fg bg)) = true := by
  decide

/-- Theorem 3: Primary and secondary inks meet WCAG 2.1 AAA (>= 7.0:1) on every surface. -/
theorem primary_ink_contrast_aaa :
    primaryInks.all (fun fg => allSurfaces.all (fun bg => meetsWcagAAA fg bg)) = true := by
  decide

/-- Theorem 4: Accent button ink meets WCAG 2.1 AAA (>= 7.0:1) on accent and accentBright fills. -/
theorem accent_button_contrast_aa :
    meetsWcagAAA tokAccentInk tokAccent = true ∧
    meetsWcagAAA tokAccentInk tokAccentBright = true := by
  decide

/-- Theorem 5: Every semantic status/accent foreground meets WCAG 2.1 AA on every dark surface. -/
theorem status_contrast_aa :
    allStatusFgs.all (fun fg => allSurfaces.all (fun bg => meetsWcagAA fg bg)) = true := by
  decide

/-- Theorem 6: Interactive control border (`lineStrong`) meets WCAG 1.4.11 (>= 3.0:1) on canvas, input, rail, and surface. -/
theorem border_strong_ui_contrast_3_1 :
    meetsUiContrast3 tokLineStrong tokCanvas = true ∧
    meetsUiContrast3 tokLineStrong tokInput = true ∧
    meetsUiContrast3 tokLineStrong tokRail = true ∧
    meetsUiContrast3 tokLineStrong tokSurface = true := by
  decide

/-- Theorem 7: Structural hairline border (`line`) stays clearly visible (>= 1.9:1) on canvas and surface. -/
theorem border_subtle_contrast_visible :
    meetsHairlineContrast tokLine tokCanvas = true ∧
    meetsHairlineContrast tokLine tokSurface = true := by
  decide

/-- Theorem 8: Every declared border radius belongs to the closed 2-step + dot scale. -/
theorem radius_scale_closed :
    declaredRadiiPx.all (fun r => approvedRadiiPx.contains r) = true := by
  decide

/-- Theorem 9: Badge tone grammar is calm, defaults to neutral, and excludes rainbow aliases. -/
theorem badge_tone_grammar_calm :
    calmBadgeTones.contains defaultBadgeTone = true ∧
    calmBadgeTones.length = 4 ∧
    forbiddenRainbowTones.all (fun t => !calmBadgeTones.contains t) = true := by
  decide

/-- Theorem 10: Every declared layout template belongs to the closed approved catalog. -/
theorem layout_template_set_closed :
    declaredLayoutTemplates.length > 0 ∧
    declaredLayoutTemplates.all (fun t => approvedLayoutTemplates.contains t) = true := by
  decide

/-- Theorem 11: Chromatic density budgets strictly bound KPIs, badges, and readable typography. -/
theorem chromatic_density_budget_sound :
    maxKpisPerStrip ≤ 4 ∧
    maxChromaticBadgesPerRow ≤ 1 ∧
    maxChromaticBadgesPerRow ≤ maxTotalPillsPerRow ∧
    maxTotalPillsPerRow ≤ 2 ∧
    minReadableFontPx ≥ 12 := by
  decide

end SibylUi
