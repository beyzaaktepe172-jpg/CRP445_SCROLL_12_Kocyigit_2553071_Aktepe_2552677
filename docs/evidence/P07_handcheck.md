# P07 hand-check verification — 2026-12-25

## PASS — technical arithmetic (Codex)

Forward: 12.2 m / 18.0 m × 100 = 610/9 % = 67.777777… %, printed as 68 %.
Reverse: 68/100 × 18.0 m = 12.24 m.
Difference: +0.04 m, or +0.327868852… % relative to the original 12.2 m.

Exact rational arithmetic with Python fractions.Fraction, plus Decimal at precision 35. The original width is inside the whole-percent rounding interval. See docs/HANDCHECK.md for the interval and scope limitation: raw ten-street observations are unavailable, so this is not a fresh survey verification.

## PASS — current browser value and source (Codex)

Installed Chrome headless, 1440x900, local project at localhost:5412. Progress 0.63 resolves b3. Counter 68%; source matches the card exactly. Text-route anchor 68 % and identical source. Renderer spans 800.32 / 1180.8 CSS px agree with 12.2 / 18.0; scale 65.6 CSS px/m. This uses exposed renderer geometry and is not called an independent ruler measurement. No page errors.

## PASS — phase gate

`node tools/vectors.mjs`: three card positions, monotonic beat index, resolve repeatability, anchor match and claims audit PASS; terminal ended “All vectors pass.” Exit 0.

## PASS — student calculation comparison (reported results)

Recorded 2026-12-25. Ece reported her own calculator operation `12.2 ÷ 18 × 100`, displayed result 67.777777 and final rounding 68 %. Ece subsequently reported Beyza’s Excel work: `=A2/B2` in C2, percentage display 67.777778 % at six decimals; D2 displays 68 % at zero decimals. Both agree with the card and current rendered value. Excel display rounding explains the last reported digit; no numerical discrepancy remains.

The student records are attributed to the people/tool reports supplied in this conversation, not fabricated by Codex. Their methods share the same supplied input values; raw dataset validation is outside the evidence available. Codex’s technical forward/reverse calculation and previous browser verification remain separate. Current vectors and full probe were rerun by Codex: PASS, exit 0; full probe 12/12. No claim is made that either student ran those commands or reviewed the final diff.

## Completion

P07 arithmetic, rounding explanation, width definition, page comparison and both reported student results are complete. docs/HANDCHECK.md contains the detailed records. Student command rerun/final diff review is still unverified before any commit; no P07 commit or push performed. No P08 work. Only documentation/bookkeeping changed. Earlier pending P02-only edits were discarded at Ece’s request; committed evidence was preserved.
