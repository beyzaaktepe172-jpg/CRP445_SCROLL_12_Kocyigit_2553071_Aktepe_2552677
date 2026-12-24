# P04 type | 2026-12-24

Codex tested the working tree based on 384c780 in headless Chrome on Windows. Finalized at user request for the P04 typography commit.

## Type and colour

Five fluid sizes in styles/stage.css cover technical labels, body, lede, display and figure. Outfit 700 sets the headings and anchor. Urbanist sets body copy and Consolas leads the measurement stack. The reading column caps at 64ch. No viewport breakpoints.

Chrome reported Outfit-Bold and UrbanistRoman for rendered heading and lede glyphs. Both were custom fonts loaded from localhost under assets/fonts. The original variable fonts and their respective OFL 1.1 licenses are bundled from the Google Fonts repository (ofl/outfit and ofl/urbanist). Fonts add 195,724 bytes outside the probe's source count. No remote font requests.

Browser checks confirmed background #E6F1FA, text #192C54 and anchor #486B97. At the trade, a canvas pixel scan at every viewport found asphalt #788595, sidewalk #C7CDD3, planting #91AF91, bicycle lane #E4C65E and markings #FAFCFF. Yellow represents only width hypothetically returned from vehicles. The planting, paving and markings illustrate possible uses without adding measured categories. The baseline remains vehicles and other uses.

## PASS | viewport measurements

CSS pixels at DPR 1. The full-width column uses Chrome with the scrollbar hidden. The Windows column includes a 15 px scrollbar in the viewport, reducing the canvas width. Both are readings from scene.dataset.pixelsPerMetre. The section spans 82% of the available canvas divided by the measured 18 m.

Chrome computed the heading, percentage and narrative sizes below. Canvas fillText instrumentation recorded the measurement font. Sizes and Windows trade-to-footer gaps are CSS pixels. The desktop targets take priority over the guide's original largest-claim hierarchy.

| Viewport | Heading | Percentage | Narrative | Labels | Full-width px/m | Windows px/m | Gap |
|---|---:|---:|---:|---:|---:|---:|---:|
| 320 x 568 | 32 | 32 | 18 | 12 | 14.5778 | 13.8944 | 16 |
| 375 x 780 | 33.578 | 33.375 | 18 | 12.125 | 17.0833 | 16.4000 | 100 |
| 768 x 1024 | 52 | 43.2 | 19.072 | 13.304 | 34.9867 | 34.3033 | 265 |
| 1440 x 900 | 64 | 48 | 20 | 14 | 65.6000 | 64.9167 | 200 |
| 2560 x 1440 | 64 | 48 | 20 | 14 | 116.6222 | 115.9389 | 413 |

At each size and in both scrollbar modes, sample progress 0.07, 0.329, 0.49, 0.63, 0.76 and 0.96. Also tested 320 x 900, 375 x 900 and 1024 x 768 with the Windows scrollbar. The 1024 px check confirmed all four desktop targets. All 78 samples resolved to their expected beats. The stage stayed pinned, with no horizontal document overflow, clipped footer or measured collisions between masthead, section, caption, controls and footer.

An initial CSS grid rule exposed the trade controls on every beat and pushed the footer off the shortest screen. Fixed hidden-state specificity and vertical spacing, then repeated the matrix. Visual inspection of temporary screenshots covered the compact section and trade, mobile anchor and desktop anchor. The narrow section keeps the endpoint labels and spaces the intermediate labels evenly.

Slider input at zero and maximum, reset, text route and return were exercised at every size. The anchor printed 68 % on both routes. Emulating reduced motion selected the text route. No data, beat, engine or checker edits.

## PASS | command evidence

```text
node tools/probe.mjs . --checks 9,12
9  PASS  every claim has a value, unit and source         4 claims carry a source
12 PASS  asset budget and basic accessibility             41 kB of source
All checks pass.

node tools/probe.mjs .
12/12 PASS
All checks pass.

node tools/vectors.mjs
All vectors pass.

node --test tests/allocation.mjs
tests 4
pass 4
fail 0
```

Diff reviewed by Codex. Independent student review and gate rerun remain pending (NOT_RUN).
