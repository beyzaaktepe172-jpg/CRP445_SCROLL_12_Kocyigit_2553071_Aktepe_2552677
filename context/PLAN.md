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
- [ ] **P01 spine** — `story.json` with six beats and one claim; no pixels
- [ ] **P02 stage** — one pinned stage, one scroll driver, six scenes, plain shapes
- [ ] **P03 data** — every numeral bound to a claim; audit empty
- [ ] **P04 type** — scale, measure, weight, one accent colour
- [ ] **P05 motion** — what moves, how far, how fast, what never moves
- [ ] **P06 craft** — composition, rhythm, 320 px, 1440 px, six captures
- [ ] **P07 claim check** — anchor recomputed by hand and compared
- [ ] **P08 performance** — bytes under budget, no long task over 100 ms
- [ ] **P09 accessibility** — keyboard path, focus order, contrast, text route
- [ ] **P10 harden** — break it on purpose; write the recovery files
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

P00 scaffold approved and prepared; first driver unresolved. Pair review and P00 commit are pending. P01–P11 gates are NOT_RUN.

## Next action

<!-- One sentence. What the next session should do, and in which folder. -->

`P01`: author `story.json` for this card from `reference/case_12.json` and the
starter's shape. Six beats, one claim, no scenes yet.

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
