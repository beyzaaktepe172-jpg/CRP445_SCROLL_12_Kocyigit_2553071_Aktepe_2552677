# P05 motion | 2026-12-24

## Movement table written before implementation

Distances use the existing section scale. Scroll durations are fractions of reader travel with no autonomous playback. The engine supplies cubic ease-in-out within each beat.

| Element | Distance or range | Duration | Easing | Purpose |
|---|---|---|---|---|
| Cold open dimension line | Left kerb to right kerb | Cold open | Engine cubic | Establish the extent being measured |
| Section ruler | Reveal ticks and metre labels left to right | The section | Engine cubic | Show how large the section is |
| Budget drawing | Reveal the fixed allocation across the full width as ruler annotations recede | The budget | Engine cubic | Locate the measured split without inventing intermediate lane widths |
| Number and source | No movement or count-up | 0 ms | None | Read the exact measured claim against the settled section |
| Trade edge | Measured split to measured split minus the example transfer, or directly to slider input | The trade or next frame on input | Engine cubic or direct | Show the same space leaving vehicles and entering other uses |
| Coda | No movement | 0 ms | None | Hold the final allocation for comparison |
| Kerbs, scale and title positions | No movement | 0 ms | None | Keep a stable reference for width |
| Progress and chapter indicator | Rail start to end, active chapter switches in place | Whole scroll | Linear progress and discrete beat changes | Locate the reader |
| Keyboard and route navigation | Adjacent beat or route top | Immediate | None | Move to the requested reading position without extra travel |

Reduced motion starts in the text route. If the reader chooses the stage, show settled scenes without interpolation. Keep explicit slider edits available.

## PASS | browser evidence

Codex ran headless Chrome at 320 x 568, 375 x 780, 768 x 1024, 1440 x 900 and 2560 x 1440 against the local server. All five final runs returned empty error arrays.

- Sampled the six beats at progress 0.07, 0.29, 0.42, 0.63, 0.78 and 0.98. Each resolved correctly. No horizontal document overflow or footer clipping. PageDown advanced through all five transitions.
- At 375 px, visual inspection caught a clipped endpoint numeral during the ruler sweep. Changed the reveal to apply opacity to each complete tick and label. Repeated the full matrix and checked the same screenshot at 0.28. The last visible label was complete.
- Compared canvas images at 0.53 and 0.63. The measured section was identical. The trade retained the dashed original split and moved the solid boundary. Eleven samples from 0.68 to 0.93 at each width showed a non-increasing vehicle width and a constant total within 0.001 CSS px. At 1440 px, geometry at 0.755, 0.76 and 0.765 was 11.9102, 11.8479 and 11.7798 m. These are diagnostic positions. Displayed widths retain claim precision.
- The default transfer changed 12.2 m and 5.8 m to 11.2 m and 6.8 m. Scrolling from 0.76 to 0.82 and back reproduced the original canvas. The coda at 0.93 and 1.00 was identical after a 650 ms wait.
- Range input events at 0, 18 and 8 m passed. The override persisted into the coda, left the measured beat unchanged and reset to the original scroll frame. Text mode and return worked at every width.
- Both switching to reduced motion and reloading with it enabled opened the text route. All six names and sentences matched story.json in order. DOM comparisons confirmed the identical value `68 %`, label `share of street width for vehicles` and source `Measured cross-sections, ten streets, share of right-of-way width`. The inline example printed 11.2 m and 6.8 m. Opting back into the stage under reduced motion gave identical canvas images at 0.69 and 0.84.

## PASS | command evidence

```text
node tools/probe.mjs . --checks 9,10,12
9  PASS  every claim has a value, unit and source         4 claims carry a source
10 PASS  reduced motion keeps the argument                reduced-motion block and text route present
12 PASS  asset budget and basic accessibility             42 kB of source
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

Codex reviewed the implementation diff. Only src/app.js and styles/stage.css changed in the application. Independent student review and gate rerun pending (NOT_RUN). Finalized at user request with Codex verification.
