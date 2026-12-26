# Accessibility audit — P09

Driver: Ece Koçyiğit. Assigned reviewer: Beyza Aktepe. All observations below are Codex browser/AX-inspector checks delegated by Ece; Ece reports final page review PASS and working functionality. No student test execution is invented.

## Text route

- Claim: vehicles receive 68 % of measured street width; not a trip or population share.
- Unit: percent of kerb-to-kerb width. Source: Measured cross-sections, ten streets, share of right-of-way width.
- Closing answer: measured allocation prioritizes vehicles; alternative allocations illustrate a choice about sharing fixed width.
- Counter-argument: taking vehicle space may cause congestion. Response/limit: the width-only model is not a traffic forecast. This explanation comes from the existing team interview, not a new dataset.
- Same six original beat sentences retained; claim values/units/source lines match story.json. The text route includes the counter-argument/model boundary; the main stage references that explanation through aria-describedby.

## Keyboard and focus — PASS

First Tab reaches the skip link. Enter opens the text route and focuses story-text. Escape returns to the stage and text-toggle. All visible interactive controls are reachable by Tab: scenario select, Reset, four ranges, route toggle. Focus indicators are solid 2 px outlines. Focus cycles out normally; no trap. Range Home=0, End=18, ArrowLeft=17.9. The reduced-motion text control also accepts Home=0.

## Accessibility inspection — PASS

Chrome CDP Accessibility.getFullAXTree (inspector, not a claimed human screen-reader session). Scenario select has an accessible name. All four sliders have distinct names and exposed numeric values; reset/toggle buttons are named. Canvas is decorative/aria-hidden, with accessible claims and route supplied by DOM. Six beat headings/sentences and the claim sources remain in the reduced-motion text route.

## Contrast — PASS

Computed visible text colours against their actual solid backgrounds: ink/paper 11.98:1, accent/paper 4.79:1, warning/paper 5.37:1. Text and stage routes have no tested contrast failures (body threshold 4.5:1; large type 3:1). Chapter-rail names are intentionally indented/clipped, not rendered text on the coloured marker; they are excluded from visible-text contrast checks. Markers use colour plus width, not colour alone. The luminance inspection is a computed-colour check, not an image pixel or native-widget theme certification.

## Responsive and reduced motion — PASS

Tested 320×568, 375×780, 768×1024, 1440×900, 2560×1440: no horizontal overflow; measured 68 % remains visible. OS reduced-motion emulation followed by reload opens the full text route with six beats, claims and identical source; no animation required. Current P08 desktop/mobile captures were already visually reviewed; P09 introduces no stage-layout or palette changes.

## Claim audit

| Claim | Value | Unit/source matches |
|---|---|---|
| street.vehicle_share | 68 % | yes |
| street.row_m | 18.0 m | yes |
| street.lane_m | 12.2 m | yes |
| street.transfer_m | 1 m | yes; hypothetical transfer |
| derived other width | 5.8 m | yes; derived from measured total/vehicle width |

Verdict: P09 technical implementation and delegated checks PASS. Ece reports checking the page and all functions working; finalization and publication explicitly authorized. Assigned reviewer Beyza retained; separate command execution remains attributed to Codex. P10 not started.
