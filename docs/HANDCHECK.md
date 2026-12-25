# P07 hand check — street.vehicle_share

## Status

Technical arithmetic and rendered-value verification: PASS (Codex, 2026-12-25).
Student calculations: PASS, based on Ece’s reported calculator result and her report of Beyza’s Excel result. Both round to 68 %. P07 calculation comparison complete. The technical calculation below remains separately attributed to Codex.

## Definition and inputs

The claim is the share of kerb-to-kerb street **width** allocated to vehicles, not trip share, modal travel share or surface area. Supplied case-12 values: right-of-way width 18.0 m, moving-lane allocation 12.2 m. These values appear in story.json and reference/case_12.json; the case-12 studio page supplies their division. No individual ten-street observations are supplied. This verifies the supplied section arithmetic, not a new analysis of the survey or an average of individual street shares.

## Technical verification — performed by Codex

Exact arithmetic uses decimal inputs as fractions: 12.2 / 18.0 = 122 / 180 = 61 / 90. No intermediate rounding.

| Step | Expression | Result | Unit |
|---|---|---|---|
| Forward ratio | 12.2 m / 18.0 m | 61/90 = 0.677777… | dimensionless |
| Percent | (61/90) × 100 | 610/9 = 67.777777… | % |
| Printed precision | round(67.777777…, 0 decimal places) | 68 | % |
| Reverse | (68/100) × 18.0 m | 12.24 | m |
| Reverse difference | 12.24 m − 12.2 m | +0.04 | m |
| Relative reverse difference | (0.04 / 12.2) × 100 | +0.327868852… | % of original vehicle width |

The printed percentage exceeds the unrounded ratio by 0.222222… percentage points. It is not an error in the width input. Whole-percent rounding to 68 covers [67.5%, 68.5%), corresponding to [12.15 m, 12.33 m) at a total of 18.0 m; 12.2 m lies inside this interval. The reverse discrepancy is therefore consistent with the declared precision.

Methods used for this technical check: Python fractions.Fraction for exact rational arithmetic and decimal.Decimal at 35-digit precision for the decimal representation. Date: 2026-12-25. These are not attributed to Ece or Beyza.

## Person A — Ece Koçyiğit

Status: PASS — calculation reported directly by Ece. Record date: 2026-12-25; exact execution date and calculator application were not specified.

| Input or step | Student's reported record |
|---|---|
| Tool/method | Calculator |
| Inputs with units | Vehicle allocation 12.2 m; total width 18.0 m |
| Entered operation | 12.2 ÷ 18 × 100 |
| Reported calculator result | 67.777777 % |
| Final whole-percent rounding | 68 % |

## Person B — Beyza Aktepe

Status: PASS — Excel calculation reported by Ece. Record date: 2026-12-25; workbook not independently inspected by Codex.

| Input or step | Student's reported record |
|---|---|
| Tool/method | Microsoft Excel |
| A2 / B2 | Vehicle allocation 12.2 m / total width 18.0 m |
| C2 formula | `=A2/B2` |
| C2 display | Percentage format, six decimal places: 67.777778 % |
| D2 display | Percentage format, zero decimal places: 68 % |

The Excel formula calculates a fraction; percentage formatting supplies the displayed factor of 100. The six-decimal display is rounded, not a claim that the exact quotient terminates. Ece’s reported calculator digits and Beyza’s Excel display are consistent with the repeating exact result 67.777777… %. Their final results agree at the required precision. These are different tools executing the same supplied-width arithmetic, not independent validation of the unavailable raw survey. The reverse calculation above is a further consistency check.

## Comparison with the current page — PASS

Chrome at 1440 × 900, progress 0.63: anchor displays 68% with the source “Measured cross-sections, ten streets, share of right-of-way width”. The text route displays 68 % and the same source. Spacing differs, the value/unit do not.

The renderer exposes vehicle span 800.32 CSS px and total span 1180.8 CSS px at 65.6 CSS px/m. Their ratio equals 12.2/18. This is a rendering consistency check using renderer geometry, not an independent physical measurement or student calculation. No browser page errors.

| Check | Rounded percentage | Difference from card |
|---|---:|---:|
| Card / stored anchor | 68 % | — |
| Codex exact arithmetic | 68 % | 0 percentage points |
| Rendered stage / text | 68 % | 0 percentage points |
| Ece's calculator result (reported) | 68 % | 0 percentage points |
| Beyza's Excel result (reported by Ece) | 68 % | 0 percentage points |

## Consequence

Within the supplied measured section, vehicles receive roughly two thirds of the width. Reallocation scenarios ask how that fixed width could be shared differently; they are hypothetical and do not predict traffic outcomes.
