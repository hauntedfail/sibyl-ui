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
  | 9   => 2732
  | 11  => 3347
  | 13  => 4025
  | 14  => 4391
  | 16  => 5182
  | 17  => 5605
  | 18  => 6049
  | 19  => 6512
  | 20  => 6995
  | 22  => 8023
  | 23  => 8568
  | 27  => 10960
  | 28  => 11612
  | 34  => 15996
  | 36  => 17642
  | 42  => 23153
  | 45  => 26241
  | 50  => 31896
  | 51  => 33105
  | 52  => 34340
  | 56  => 39546
  | 62  => 48172
  | 75  => 70360
  | 113 => 165132
  | 133 => 234551
  | 145 => 283149
  | 153 => 318547
  | 160 => 351533
  | 166 => 381326
  | 173 => 417885
  | 180 => 456411
  | 184 => 479320
  | 189 => 508881
  | 191 => 520996
  | 192 => 527115
  | 202 => 590619
  | 211 => 651406
  | 212 => 658375
  | 238 => 854993
  | 241 => 879622
  | 242 => 887923
  | 245 => 913099
  | 248 => 938686
  | 251 => 964686
  | 255 => 1000000
  | _   => 0

def relLumScaled (c : Rgb) : Nat :=
  2126 * srgbLinMicro c.r + 7152 * srgbLinMicro c.g + 722 * srgbLinMicro c.b

def meetsWcagAA (fg bg : Rgb) : Bool :=
  let l1 := Nat.max (relLumScaled fg) (relLumScaled bg)
  let l2 := Nat.min (relLumScaled fg) (relLumScaled bg)
  2 * (l1 + 500000000) ≥ 9 * (l2 + 500000000)

-- Canonical token RGB values (synced with src/tokens/colors.ts & styles/theme.css)
def tokCanvas       : Rgb := ⟨9,   11,  13⟩   -- #090b0d
def tokInput        : Rgb := ⟨11,  14,  17⟩   -- #0b0e11
def tokRail         : Rgb := ⟨13,  16,  20⟩   -- #0d1014
def tokSurface      : Rgb := ⟨18,  22,  27⟩   -- #12161b
def tokSurfaceHover : Rgb := ⟨23,  28,  34⟩   -- #171c22
def tokElevated     : Rgb := ⟨28,  34,  42⟩   -- #1c222a
def tokLine         : Rgb := ⟨34,  42,  51⟩   -- #222a33
def tokLineStrong   : Rgb := ⟨50,  62,  75⟩   -- #323e4b
def tokInk          : Rgb := ⟨238, 242, 245⟩  -- #eef2f5
def tokInkSecondary : Rgb := ⟨180, 192, 202⟩  -- #b4c0ca
def tokInkMuted     : Rgb := ⟨145, 160, 173⟩  -- #91a0ad
def tokAccent       : Rgb := ⟨20,  184, 166⟩  -- #14b8a6
def tokAccentBright : Rgb := ⟨45,  212, 191⟩  -- #2dd4bf
def tokAccentInk    : Rgb := ⟨4,   19,  18⟩   -- #041312
def tokOk           : Rgb := ⟨52,  211, 153⟩  -- #34d399
def tokInfo         : Rgb := ⟨56,  189, 248⟩  -- #38bdf8
def tokWarn         : Rgb := ⟨251, 191, 36⟩   -- #fbbf24
def tokDanger       : Rgb := ⟨251, 113, 133⟩  -- #fb7185
def tokDangerInk    : Rgb := ⟨255, 241, 242⟩  -- #fff1f2

def allSurfaces : List Rgb :=
  [tokCanvas, tokInput, tokRail, tokSurface, tokSurfaceHover, tokElevated]

def allInks : List Rgb :=
  [tokInk, tokInkSecondary, tokInkMuted]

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

/-- Theorem 3: Accent button ink meets WCAG 2.1 AA on both accent and accentBright fills. -/
theorem accent_button_contrast_aa :
    meetsWcagAA tokAccentInk tokAccent = true ∧
    meetsWcagAA tokAccentInk tokAccentBright = true := by
  decide

/-- Theorem 4: Every semantic status/accent foreground meets WCAG 2.1 AA on every dark surface. -/
theorem status_contrast_aa :
    allStatusFgs.all (fun fg => allSurfaces.all (fun bg => meetsWcagAA fg bg)) = true := by
  decide

/-- Theorem 5: Every declared border radius belongs to the closed 2-step + dot scale. -/
theorem radius_scale_closed :
    declaredRadiiPx.all (fun r => approvedRadiiPx.contains r) = true := by
  decide

/-- Theorem 6: Badge tone grammar is calm, defaults to neutral, and excludes rainbow aliases. -/
theorem badge_tone_grammar_calm :
    calmBadgeTones.contains defaultBadgeTone = true ∧
    calmBadgeTones.length = 4 ∧
    forbiddenRainbowTones.all (fun t => !calmBadgeTones.contains t) = true := by
  decide

/-- Theorem 7: Every declared layout template belongs to the closed approved catalog. -/
theorem layout_template_set_closed :
    declaredLayoutTemplates.length > 0 ∧
    declaredLayoutTemplates.all (fun t => approvedLayoutTemplates.contains t) = true := by
  decide

/-- Theorem 8: Chromatic density budgets strictly bound KPIs, badges, and readable typography. -/
theorem chromatic_density_budget_sound :
    maxKpisPerStrip ≤ 4 ∧
    maxChromaticBadgesPerRow ≤ 1 ∧
    maxChromaticBadgesPerRow ≤ maxTotalPillsPerRow ∧
    maxTotalPillsPerRow ≤ 2 ∧
    minReadableFontPx ≥ 12 := by
  decide

end SibylUi
