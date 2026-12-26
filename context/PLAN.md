# context/PLAN.md

<!--
STATE. Where we are, right now, and what is next. Update this file at the start
of every phase, not at the end. A plan written after the work is a report.

One unchecked box per phase. The first unchecked box is the current phase, and
`context/ANTI_AMNESIA.md` tells a fresh session to find it.
-->

**Case 12 — Street Width Is a Policy**
**Anchor claim:** `street.vehicle_share` = `68` `%`

## The twelve phases

- [x] **P00 setup** — SETUP_PROMPT.md authored, interview answered, scaffold approved
- [x] **P01 spine** — verify six beats, one anchor and two supporting claims. Preserve placeholders.
- [x] **P02 stage** — one pinned stage, one scroll driver, six scenes, plain shapes
- [x] **P03 data** — every numeral bound to a claim; audit empty
- [x] **P04 type** — scale, measure, weight, one accent colour
- [x] **P05 motion** — what moves, how far, how fast, what never moves
- [x] **P06 craft** — composition, rhythm, 320 px, 1440 px, six captures
- [x] **P07 claim check** — anchor recomputed by hand and compared
- [x] **P08 performance** — bytes under budget, no long task over 100 ms
- [x] **P09 accessibility** — keyboard path, focus order, contrast, text route
- [x] **P10 harden** — break it on purpose; write the recovery files
- [ ] **P11 package** — twelve checks, receipt, four-minute defence

## Gates

| gate | command | reads |
|---|---|---|
| vectors | `node tools/vectors.mjs` | the card's three vectors |
| probe | `node tools/probe.mjs .` | the twelve checks |
| budget | `wc -c ...` | first load under 6 MB |

A gate is `PASS` only when you ran it and saw it pass. `NOT_RUN` is honest.
`BLOCKED` needs the reason written here, not in a message.

## Status

P01 completed, committed as `5889b13` and pushed to origin/master. P02 implementation and Codex browser checks complete (2026-12-23): six scenes, scaled section, kerbs, scale bar, hypothetical allocation interaction. Vectors and probe checks 6/7/8 PASS. Full probe 11/12; only check 3 FAIL (3 commits, minimum 5). P02 complete at Ece’s request: prepared by Ece with Codex assistance, reviewed by Beyza (reported by Ece), gates executed by Codex instead of the independent student rerun. Student-run requirement remains unfulfilled; substitution disclosed; details in docs/evidence/P02_stage.md. P03 finalized at user request using Codex review and passing phase gates. Independent student review and rerun unverified. See docs/evidence/P03_data.md. P04 finalized at user request with Codex verification. Independent student review and gate rerun pending. Five widths PASS, checks 9 and 12 PASS, full probe 12/12. See docs/evidence/P04_type.md. P05 finalized at user request with Codex verification. Independent student review and gate rerun pending. Checks 9/10/12 and full probe PASS. See docs/evidence/P05_motion.md. P06 finalized at user request with Codex verification (2026-12-25). Independent student review and gate rerun pending. Three editable scenarios and four uses tested at five widths. Six captures, checks 6-12 and full probe PASS. See docs/evidence/P06_craft.md. Latest P06 visual refinement (2026-12-25): opening, drawing field, anchor badge, transfer highlight and font/layout timing fix complete. Five widths and six refreshed captures PASS; full probe 12/12. Student report of working interactions predates this refinement; no independent review of the latest revision is claimed. P07 complete: Ece calculator 67.777777 % and Beyza Excel 67.777778 % (reported by Ece) both round to 68 %. Technical reverse check and page/source comparison PASS; vectors and full probe rerun PASS (12/12). Student command rerun/final diff review unverified; no commit/push. See docs/HANDCHECK.md and docs/evidence/P07_handcheck.md. P08 complete: local SVG warning marker removes cold system-font fallback. Two 4x CPU, 30-second scrolls PASS with no long tasks, maximum gaps 50.0/50.1 ms, payload 267,145 bytes; full probe 12/12, allocation tests 4/4. Ece confirmed P08 driver Ece/reviewer Beyza and reported the page and measurements correct; finalization authorized. Student command rerun is not claimed. P09 technical checks complete: keyboard/focus/Escape, AX inspection, contrast, reduced motion and five widths PASS; Ece reports final page review PASS and authorizes commit/push. Driver Ece/reviewer Beyza. P10 technical checks PASS: five disposable-copy fault scenarios and recovery-file check complete; originals unchanged; Ece reports final page check PASS and authorizes commit/push. Driver Ece/reviewer Beyza; separate partner/fresh-agent drills not claimed. P11 NOT_RUN.

## Next action

P10 finalized, driver Ece/reviewer Beyza; Ece reports checking the page and all functions working and authorizes publication. P11 is first unchecked and not started. See docs/RECOVERY.md and docs/evidence/P10_harden.md.

## Risks, in the order they will bite

1. **Check nine.** A number typed into a caption instead of a claim. This is the
   first failure every pair hits and the hardest to see later.
2. **The share arithmetic.** Beat spans must be contiguous and sum to 1.000. Do
   not round the ends to two decimals and expect them to meet.
3. **The scene painter.** Each scene is your code. The starter's six are shapes,
   not designs, and a map or a chart is a real piece of work. Budget a day.
4. **The 320 px layout.** Design the type scale first, or you will write a
   second stylesheet and let it drift.

## P00 preparation checks (2026-12-21)

Scaffold vectors: PASS. Full probe: 10/12; check 3 and 4 pending real Git history and prompt entries. Later phase gates remain NOT_RUN.
