# P03 data evidence | 2026-12-24

Codex ran these checks on Windows with Node v26.14.0 against the working tree based on 708f237.

## PASS | required gate

```text
node tools/vectors.mjs
PASS  progress 0     → beat 0  Cold open   (card says 0)
PASS  progress 0.63  → beat 3  The number   (card says 3)
PASS  progress 1     → beat 5  Coda   (card says 5)
PASS  beat index never moves backwards across 1001 probes
PASS  resolve() is identical when called twice
PASS  anchor "street.vehicle_share" matches the card "street.vehicle_share"
PASS  claims audit
All vectors pass.

node tools/probe.mjs . --checks 6,7,8,9
6  PASS  story.json validates and covers the scroll       6 beats, 4 claims
7  PASS  the engine is deterministic                      8 probes stable
8  PASS  the card vectors resolve                         3 vectors match case 12
9  PASS  every claim has a value, unit and source         4 claims carry a source
All checks pass.
```

## PASS | allocation and fault tests

`node --test tests/allocation.mjs` reported 4 tests, 4 pass, 0 fail. All 181 slider positions conserve the measured width. A 20.5 m test copy also passed. The calculation rejects -0.01 m and 18.01 m before rounding, non-finite values, null, strings and zero total width. Native range controls can clamp invalid values, so these tests call the calculation directly.

| State | Vehicles | Other uses | Total |
|---|---:|---:|---:|
| Measured | 12.2 m | 5.8 m | 18.0 m |
| Default coda | 11.2 m | 6.8 m | 18.0 m |
| Minimum | 0.0 m | 18.0 m | 18.0 m |
| Maximum | 18.0 m | 0.0 m | 18.0 m |

The trade references street.transfer_m for the illustrative metre. Both routes use formatClaim. The slider, section and captions share the same rounded vehicle width. Subtraction in tenths preserves the total. The measured anchor stays independent.

## PASS | browser observations

Headless Chrome used a temporary loopback server, a controlled frame queue and scripted input events. Faults were applied to served copies only.

- Delete the anchor source and reload. Startup stopped with `claim street.vehicle_share: no source`. Restore the original response and reload. The stage rendered and the claims audit returned [].
- Change street.lane_m to 12.0 m in a test response. The text route showed 12.0 m and the trade at about 76% scroll showed 11.6 m and 6.4 m. Restoring the original returned 12.2 m in text and 11.8 m and 6.2 m at that position.
- Set the trade slider to minimum and maximum. Chrome showed both endpoint pairs above. Reset returned 11.8 m and 6.2 m. Scrolling back to The number showed 68 % with its measured source.

## Pre-commit full repository probe

`node tools/probe.mjs .` passed 11/12. Only `3  FAIL  at least five commits  4 commits` remains. This was the only failure before the P03 commit.

## Review

Diff reviewed. Beat shares remain 14%, 19%, 18%, 17%, 18%, 14%. No changes to the original three claims, engine, checker, reference, HTML or CSS. For P04-P06 consider architectural dimension lines aligned with fixed kerbs and the movable division. No redesign here.

Finalized at user request on 2026-12-24. Codex reran all four allocation tests, vectors and checks 6-9 successfully. The available records do not verify an independent student review or gate rerun.
