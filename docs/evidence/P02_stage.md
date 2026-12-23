# P02 stage — 2026-12-23

## Before coding: six-frame sketch

Read Studio Guide P02, Story Cards case 12 studio page (p25), and Techniques Atlas entries Mapping the Shadows and Lusion.

```text
Cold open   | kerb ================= kerb | car -> (scroll-driven)
Section     | |---|---|---|---|---|---| | measured ticks, common scale
Budget      | [ vehicle allocation ][ other uses ] | bar fills
Number      | [ vehicle allocation ][ other uses ] | measured anchor
Trade       | [ reduced vehicle ][ released | other uses ] | draggable boundary
Coda        | [ reduced vehicle ][ other uses ] | held still, no canvas labels
```

One section function and one width-based metres-to-pixels scale serve all frames. No measured breakdown of remaining space is invented; it is labelled other uses. One SI metre is transferred in the default trade demonstration, per the studio board; the draggable boundary is explicitly hypothetical. P03 data boundary/fault tests are not claimed here.

## Implementation and gates

P02 complete at Ece’s request, with Beyza’s reported review and Codex-run gates. Independent student command execution was explicitly substituted by Codex; see final attribution below.

### PASS — implementation

One sticky stage, one scroll listener and one resolve call per draw. Six painters reuse one section function; scroll progress drives the opening car, section reveal, allocation fill and default metre transfer. No clock-driven loop remains. Range input and keyboard adjust a hypothetical allocation. Kerbs and total width stay fixed. The coda holds still. Case 01 title, description, unit and text-route title removed. The text route and reduced-motion preference remain usable. Story data, source card, engine and checker unchanged.

### PASS — automated gates (Codex run, 2026-12-23)

- `node tools/vectors.mjs`: All vectors pass.
- `node tools/probe.mjs . --checks 6,7,8`: all selected checks PASS.
- `git diff --check`: clean.
- Full `node tools/probe.mjs .`: 11/12 PASS; only check 3 FAIL (3 commits, minimum 5). Expected history requirement; no empty commits added.

### PASS — real Chrome browser checks (Codex run)

Playwright with installed Google Chrome, headless, local server at localhost:5412. All six beats checked at 1440x900, 375x900 and 320x900; stage top stays zero, no horizontal overflow. At anchor progress 0.63, vehicle/total pixel ratio equals 12.2/18. Same anchor canvas after reload is identical. Range keyboard and pointer dragging work; zero allocation draws zero vehicle width. Coda canvas remains identical after a delay. Text-route round-trip and reduced-motion text route PASS. No browser page errors.

Additional pointer-drag and control/caption overlap checks at 375x780, 320x568 and 1440x900 PASS. Screenshots were inspected at mobile section/trade and desktop anchor; final captures reside temporarily at /private/tmp/p02-final-375.png, /private/tmp/p02-final-320.png and /private/tmp/p02-final-1440.png (not permanent submission captures).

Common scale = (canvas CSS width * 0.82) / total metres. At 1440px: 65.6 CSS px/m; vehicle width 800.32px. At 375px: 17.083333 CSS px/m; vehicle width 208.416667px. At 320px: 14.577778 CSS px/m. DPR scales the backing canvas, not these proportions. Scale bar uses the same mapping. A small instrumented sample at desktop recorded a maximum 0.2ms through the final section restore (5 samples); this is not a comprehensive P08 performance benchmark.

### PASS — final delegated gate run — 2026-12-23

Ece explicitly confirmed Beyza reviewed the page and changes but did not run commands. Ece then requested Codex run the tests instead and close P02. Codex reran `node tools/vectors.mjs` (All vectors pass) and `node tools/probe.mjs . --checks 6,7,8` (all selected checks pass), both exit 0.

P02 is marked complete at Ece's request with this disclosed substitution. Driver: Ece Koçyiğit with Codex assistance. Reviewer: Beyza Aktepe, as reported by Ece. Automated gate executor: Codex. Independent student command run: NOT_RUN; the guide's student-run requirement was not fulfilled and is not represented as fulfilled. P02 implementation and automated gates PASS. No P02 commit/push and no P03 work.
