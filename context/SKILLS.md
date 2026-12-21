# context/SKILLS.md

<!--
METHOD. How to do the things this specific project needs. Not a tutorial: the
commands you will actually run, in the order you will run them.

Fill in the CAPITALS, delete this comment, and keep it under two pages.
-->

## Run the page

```
node tools/serve.mjs
```

Serves the repository root on `http://localhost:5412`. No build step, no watch
mode: edit a file, reload the browser. If you need a different port,
`PORT=5412 node tools/serve.mjs`.

## Test the engine without a browser

```
node tools/vectors.mjs
```

The three card vectors, monotonicity, determinism, the anchor, and the claims
audit. This is the fastest feedback loop in the project and it runs in about
40 ms. Run it after every edit to `story.json` or `src/engine.js`.

## Test the whole repository

```
node tools/probe.mjs .
echo $?
```

Twelve checks. The exit code is the number of failures, so `0` is a clean pass.
`--json` gives a machine-readable report; `--checks 6,7,8` runs a subset.

## Add or change a claim

1. Add the object to `claims` in `story.json`: `value`, `unit`, `digits`,
   `label`, `source`.
2. Reference it from a beat's `claims` array. A beat may only print claims it
   names.
3. Print it through `formatClaim(claim)` — never interpolate a number.
4. Run `node tools/vectors.mjs`; the audit must stay empty.

## Change a beat's span

Edit `start`/`end` on the two beats that touch. They must stay contiguous:
`beats[i].end === beats[i+1].start`, first `start` is `0`, last `end` is `1`.
Then update the card's vectors in `reference/case_12.json` **only if the card
itself changed** — otherwise you have broken check eight and should revert.

## Recompute the anchor by hand

Open `docs/HANDCHECK.md`. Write the arithmetic in three lines: the inputs with
their units, the division or multiplication, and the rounded result. Compare it
with `story.json`. If they differ, write down the difference — it is one of the
more interesting things this assignment can produce.

## Take the six required captures

At 1440×900 and at 375×780, at these scroll positions:

| capture | position | what it must show |
|---|---|---|
| `01_open.png` | 0.00 | the opening beat, type and scene |
| `02_before.png` | the beat before the claim | the setup, no claim yet |
| `03_claim.png` | the claim beat | the number, its unit, its source |
| `04_after.png` | the beat after the claim | the consequence |
| `05_text.png` | the text route | the same argument, printed |
| `06_mobile.png` | the claim beat, 375 px | no horizontal overflow |

Save them in `docs/screenshots/`. The marker opens them.

## Check the budget

```
wc -c index.html src/*.js src/*.mjs styles/*.css story.json | tail -1
```

Under 6 MB is generous; if you are near it, the problem is an image, not code.

## Serve a second copy without breaking the first

```
PORT=5499 node tools/serve.mjs
```

Useful when comparing two variants of one scene side by side.
