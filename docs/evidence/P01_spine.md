# P01 spine verification — 2026-12-21

## PASS — card comparison

Compared story.json with reference/case_12.json and docs/SPEC.md. All six names and nonempty sentences match verbatim. Adding shares in hundredths gives 14 + 19 + 18 + 17 + 18 + 14 = 100 (1.000). Each end equals the next start. The six placeholder scenes remain unchanged.

Node comparison output (name, start, end, share)

```
Cold open 0 0.14 0.14
The section 0.14 0.33 0.19
The budget 0.33 0.51 0.18
The number 0.51 0.68 0.17
The trade 0.68 0.86 0.18
Coda 0.86 1 0.14
PASS 6 spans, 3 claims, audit []
[ 'claim street.vehicle_share: no source' ]
```

The last line comes from deleting the anchor source in a memory-only copy. The engine correctly reported the omission despite the guide saying the audit stays empty. The intact story returned no issues.

| Beat | Claim | Value | Digits | Source |
|---|---|---|---|---|
| b1 | street.row_m | 18.0 m | 1 | Measured kerb to kerb, ten streets |
| b2 | street.lane_m | 12.2 m | 1 | Measured cross-section |
| b3 | street.vehicle_share (anchor) | 68 % | 0 | Measured cross-sections, ten streets, share of right-of-way width |

Labels, units, precision, sources and beat references match the card and specification. The other beats reference no claims. All three use the same ten-street dataset.

## PASS — node tools/vectors.mjs

```

Case 12 — Street Width Is a Policy
──────────────────────────────────────────────────────────────────
PASS  progress 0     → beat 0  Cold open   (card says 0)
PASS  progress 0.63  → beat 3  The number   (card says 3)
PASS  progress 1     → beat 5  Coda   (card says 5)
──────────────────────────────────────────────────────────────────
PASS  beat index never moves backwards across 1001 probes
PASS  resolve() is identical when called twice
PASS  anchor "street.vehicle_share" matches the card "street.vehicle_share"
PASS  claims audit
──────────────────────────────────────────────────────────────────
All vectors pass.
```

## FAIL — node tools/probe.mjs .

Checks 3 and 4 also failed during setup. Only the P00 commit and two dated phase entries exist. The remaining ten checks passed.

```

CRP445 — The Long Scroll · repository probe
path  C:\Users\USER\Desktop\CRP445_SCROLL_12_Kocyigit_2553071_Aktepe_2552677
case  12
────────────────────────────────────────────────────────────────────────
  1  PASS  repository folder name                           case 12
  2  PASS  required files                                   18 files present
  3  FAIL  at least five commits                            1 commits
  4  FAIL  PROMPTS.md has dated entries                     2 dated entries
  5  PASS  context and evidence files have content          all eight files carry real text
  6  PASS  story.json validates and covers the scroll       6 beats, 3 claims
  7  PASS  the engine is deterministic                      8 probes stable
  8  PASS  the card vectors resolve                         3 vectors match case 12
  9  PASS  every claim has a value, unit and source         3 claims carry a source
 10  PASS  reduced motion keeps the argument                reduced-motion block and text route present
 11  PASS  no remote runtime dependency                     no remote URLs in code or markup
 12  PASS  asset budget and basic accessibility             40 kB of source
────────────────────────────────────────────────────────────────────────
2 check(s) failed.
```

## PASS — independent student vector rerun — 2026-12-23

P01 was prepared by Beyza Aktepe, as confirmed by Ece Koçyiğit. Ece independently ran `node tools/vectors.mjs` on her own Mac and supplied the terminal output in this conversation. All vectors passed: the three card positions, monotonic beat index across 1001 probes, deterministic resolve, anchor match and claims audit. This was a student-run test, not an agent-run test.

Ece also opened the project using Live Server: the page loads and text is readable; the section and allocation graphics are not yet visible. P01 preserves placeholder scenes; this observation does not establish completion of later visual phases.

## PASS — delegated content review — 2026-12-23

At Ece's request, Codex inspected story.json against reference/case_12.json and docs/SPEC.md. All six names, nonempty lines and exact start/end values match. Spans are contiguous from 0 to 1 and shares total 100 hundredths. Claims are 18.0 m, 12.2 m and anchor 68 %, with matching labels, precision, sources and beat references. Placeholder scenes remain. `git diff 87de78b HEAD -- story.json reference/case_12.json docs/SPEC.md src styles index.html` returned no implementation changes. Codex also reran `node tools/vectors.mjs`: all vectors PASS. This content/diff review was performed by Codex on Ece's behalf; it is not recorded as a student-performed diff review.

## FAIL — current student-run full probe — 2026-12-23

Ece supplied the output of `node tools/probe.mjs .` from her Mac: 11/12 checks PASS. Check 3 FAIL: 2 commits, minimum 5. Check 4 PASS: 3 dated entries. Checks 1, 2 and 5–12 PASS. This supersedes the historical 10/12 result for current status, but the full probe is not a PASS. The history threshold remains a repository-wide requirement to meet through real subsequent work.

## P01 completion

P01 content verification and independent student vector rerun are complete. Ece delegated the remaining content/diff inspection to Codex. P01 is marked complete with this attribution; future phases remain NOT_RUN. No commit or push was performed.
