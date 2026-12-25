# P06 craft final verification | 2026-12-25

## Scope and earlier phase changes

Codex revised the working tree based on 2693843. The user requested finalization and commit before independent review. The user requested a side-by-side comparison with three editable designs. Both sections are drawn on the same canvas. No changes to story.json, the reference, the engine, the probe or the six beat boundaries.

- P02 display. The first four beats keep the full-width section. The trade and coda use two equal-scale views of the same total width. The coda holds the selected design and allows further edits.
- P03 data. The new src/design.js divides the hypothetical remainder among cycling, planting and walking. The measured section shows only 12.2 m vehicles and a hatched 5.8 m remainder. No observed sidewalk, planting or bicycle widths or lane counts are asserted. The 68 % anchor and source come directly from story.json. Proposed vehicle share is proposed vehicle width divided by measured total, formatted as a percentage at anchor precision.
- P04 presentation. Outfit Bold, Urbanist, technical labels and palette retained. The single car identifies the vehicle category. Buildings and people are illustrative. A single clear sidewalk runs along the outside edge of the proposed planting strip. The car and walker use solid #192C54. The bicycle and tree paths are unchanged. Very narrow strips omit symbols when they cannot fit. The width controls retain exact readouts.
- P05 motion. The dimension, ruler, surface reveal and anchor hold remain. The scroll-driven trade now ends at the requested Balanced Street preset. The original one-metre transfer remains an intermediate example in the text route. The measured panel stays fixed. Both vehicle bands start at the same origin. Dashed centrelines are directional markers only on the proposed road and cycle track. Direct edits override interpolation. Reset restores the selected preset at its full allocation, replacing the former scroll-position reset. The text route includes the same controls below the six beats and claims, with no scroll animation.

## Design assumptions

The presets are hypothetical examples for comparison. They are not survey findings or engineering recommendations. All widths in metres.

| Design | Vehicles | Walking | Cycling | Green | Total | Vehicle share |
|---|---:|---:|---:|---:|---:|---:|
| Balanced Street | 6.7 | 5.3 | 3.5 | 2.5 | 18.0 | 37 % |
| Pedestrian Priority | 6.7 | 6.3 | 3.0 | 2.0 | 18.0 | 37 % |
| Cycling Priority | 6.7 | 3.8 | 5.5 | 2.0 | 18.0 | 37 % |

The project brief specifies 6.7 m for two-way vehicle travel including buses and trucks, 2 m of clear walking space on one side, 3 m for two-way cycling and 1.5 m for planting. Each slider displays its target and switches to an individual text warning below it. Warnings do not block hypothetical values. See the [design ledger](../../context/LEDGER.md) for the GDCI and NACTO references and limits. They are independent of the original measurements.

Largest remainders allocate spare tenths in display order for ties. Editing one slider divides the rest proportionally among the others, equally if all their weights are zero. The extreme settings test conservation and do not imply feasibility.

## PASS | final Chrome runs

Tested 320 x 568, 375 x 780, 768 x 1024, 1440 x 900 and 2560 x 1440 with both standard and hidden scrollbars. All six scenes resolved. No viewport overflow or clipped footers detected. The previous narrow trade footer failure was corrected. The desktop and mobile views keep both sections side by side.

| CSS viewport width | Single section px/m | Each comparison px/m |
|---:|---:|---:|
| 320 | 14.5778 | 7.4314 |
| 375 | 17.0833 | 8.7083 |
| 768 | 34.9867 | 17.8351 |
| 1440 | 65.6000 | 33.4401 |
| 2560 | 116.6222 | 59.4488 |

DPR 1, scrollbar hidden. The comparison uses the smaller of the two available plot widths divided by the measured total for both drawings, avoiding subpixel column rounding differences.

- Reviewed the six refreshed captures and 320 px warning view. Both sections have matching 0 to 18 m rulers with one tick per metre. The proposed key follows street order. At 320 px the four widths fit in two rows and three simultaneous orange warnings leave the footer visible. See the [planting rationale](../../context/LEDGER.md#p06-comparison-refinement-2026-12-25).
- At all five widths Chrome confirmed four segment entries, Custom Scenario after slider changes and the original preset name after Reset. The reduced-motion controls passed the same name and reset checks. Both rulers use the same scale even when browser rounding produces slightly different panel widths.
- At every width selected all presets, exercised minimum and maximum on every slider, verified the displayed shares and total, reset each preset and checked persistence through coda and return. Reverse scrolling reproduced the midpoint allocation. The measured width and 68 % stayed fixed.
- Switching reduced motion on and reloading both opened the text route. All three scenarios and reset worked there at every width. The measured value and source matched exactly, including "Measured cross-sections, ten streets, share of right-of-way width".
- Loaded with cache disabled, external DNS blocked and localhost available. All eight subresources were local. Switched Chrome offline after loading, confirmed navigator.onLine was false, then tested all widths under 4x CPU throttling. No uncaught errors. This uses the local project server.
- Keyboard-only at 375 px. PageDown reached the trade. Tab and ArrowDown selected Pedestrian Priority. Tab passed reset and reached the vehicle slider. Home, End and ArrowLeft yielded 0, 18 and 17.9 m.
- Node assertions checked 2,172 positions (three presets times four sliders times 181 steps), 1,001 default scroll samples and 103 rejected cases. Invalid cases included negative and excess widths before rounding, non-finite, null, undefined, string and off-step values, wrong totals, malformed arrays and invalid preset indices. Tests called the model directly because native sliders clamp their own values.

## PASS | refinement checks

- All presets met all four targets. Chrome tested each target at 0.1 m below, exactly at and 0.1 m above for all presets and widths. Warning states matched the strict less-than comparisons. Assigning the entire width to any slider triggered all three other warnings. Reduced motion loaded the text controls and warned when walking was reduced to 1.9 m. Reset restored the selected preset.
- Instrumented drawing transforms for three presets and two custom allocations at four scales. All pictogram scales were identical within each viewport across 20 drawings. Surface spans matched the four input values and the sidewalk was a single strip. Vehicle, pedestrian, bicycle and tree artwork uses fixed illustration dimensions of 2.1 m across, 1.75 m tall, 1.85 m across and 3.6 m tall respectively. These are pictogram conventions, not site measurements. The drawing omits an object when its footprint cannot fit. Trunks stay inside planting strips.

## PASS | six captures

Reviewed the six saved Chrome PNGs together and verified image dimensions. All files are in docs/screenshots.

| Capture | Viewport | Position |
|---|---|---|
| 01_open.png | 1440 x 900 | 0.00 |
| 02_before.png | 1440 x 900 | 0.445, budget reveal |
| 03_claim.png | 1440 x 900 | 0.63, measured share and source |
| 04_after.png | 1440 x 900 | 0.853, measured and Balanced Street |
| 05_text.png | 1440 x 900 | Text route, claims and six sentences |
| 06_mobile.png | 375 x 780 | 0.63, mobile claim |

## PASS | gates

Final rerun on 2026-12-25 covered the model and drawing assertions, all five Chrome widths, reduced motion, offline operation and keyboard controls. Chrome reported no errors.

```text
node tools/probe.mjs . --checks 6,7,8,9,10,11,12
6  PASS  story.json validates and covers the scroll       6 beats, 4 claims
7  PASS  the engine is deterministic                      8 probes stable
8  PASS  the card vectors resolve                         3 vectors match case 12
9  PASS  every claim has a value, unit and source         4 claims carry a source
10 PASS  reduced motion keeps the argument                reduced-motion block and text route present
11 PASS  no remote runtime dependency                     no remote URLs in code or markup
12 PASS  asset budget and basic accessibility             52 kB of source
All checks pass.

node tools/vectors.mjs
All vectors pass.

node --test tests/allocation.mjs
tests 4
pass 4
fail 0
```

The probe source count excludes the new modules and font assets. All nine runtime files total 261,557 bytes on disk. Independent student review and gate rerun are pending (NOT_RUN).

Full repository probe `node tools/probe.mjs .` passed 12/12. Codex reviewed the working diff. The following supplemental assertions can be rerun from the repository root using PowerShell and Node.

```powershell
@'
import assert from 'node:assert/strict';
import {designModel} from './src/design.js';
import story from './story.json' with {type:'json'};
const model=designModel(story), copy=structuredClone(story);
let checks=0,bad=0;
for(let i=0;i<3;i++){
 const w=model.preset(i).widths;
 assert.deepEqual(w,[[6.7,3.5,2.5,5.3],[6.7,3,2,6.3],[6.7,5.5,2,3.8]][i]);
 for(let k=0;k<4;k++){
 for(let j=0;j<=180;j++){
 const out=model.adjust(w,k,j/10);
 assert.equal(out[k],j/10);assert.equal(out.reduce((a,b)=>a+Math.round(b*10),0),180);
 assert.ok(out.every(n=>n>=0&&n<=18));assert.equal(model.describe(out).share,Math.round(out[0]*100/18)+' %');
 assert.deepEqual(model.describe(out).warnings,out.map((v,i)=>v<[6.7,3,1.5,2][i])); checks++;
 }
 for(let v of [-.01,18.01,0.01,null,'1',NaN,Infinity,undefined]){assert.throws(()=>model.adjust(w,k,v),RangeError);bad++}
 }
}
for(const w of [[18,1,0,0],[18,0,0],[0,0,0,0],[18,-1,0,1]]){assert.throws(()=>model.describe(w),RangeError);bad++}
for(const i of [-1,3,1.5]){assert.throws(()=>model.preset(i),RangeError);bad++}
for(let i=0;i<=1000;i++)model.describe(model.preset(0,i/1000).widths);
for(let i=0;i<3;i++)console.log(model.describe(model.preset(i).widths));
assert.deepEqual(story,copy);
console.log({checks,bad,scroll:1001});
'@ | node --input-type=module
```

Drawing transform and strip checks

```powershell
@'
import {compare} from './src/section.js';
import {designModel} from './src/design.js';
import story from './story.json' with {type:'json'};
import assert from 'node:assert/strict';
const model=designModel(story);
globalThis.Path2D=class{moveTo(){} arc(){}};
for(const scale of [7.4314,8.7083,33.4401,59.4488]){
 let baseline;
 for(let i=0;i<5;i++){
  const sizes=[], rects=[];
  const g=new Proxy({scale:(a,b)=>sizes.push([Math.abs(a)/scale,b/scale]),fillRect:(x,y,w,h)=>{if(y===300)rects.push([x,w])}},{get:(o,k)=>o[k]??(()=>{})});
  const proposal=i<3?model.preset(i):{edge:i,widths:[i,4,4,10-i]};
  compare(g,{x:0,y:300,height:40,total:18,scale,rise:120},{},12.2,proposal);
  assert.equal(sizes.length,5);
  if(i)assert.deepEqual(sizes,baseline);
  baseline=sizes;
  const [,bike,green,walk]=proposal.widths;
  const spans=rects.filter(([x,w])=>w>2).map(([x,w])=>Math.round(Math.abs(w/scale)*100)/100);
  assert.deepEqual(spans,[proposal.edge,bike,green,walk]);
 }
}
console.log('PASS: fixed transforms and single sidewalk and planting strip for 20 drawings');
'@ | node --input-type=module
```


## P06 visual enrichment — 2026-12-25 (latest verification)

Requested by Ece after reporting all existing browser interactions worked. That user report predates these visual changes and is not presented as a review of this final version.

### Changes

- Opening: larger editorial title, quiet depth through local CSS gradients and a framed illustration field.
- Measurement scenes: subtle unlabelled drafting grid, registration marks and a scroll-resolved sweep. This field is illustrative, not an added measurement axis.
- Anchor: high-contrast measured-share badge. Original value/source and scale unchanged.
- Comparison: a highlighted band and directional marker span the difference between measured and proposed vehicle width; the caption reports released width (or extra vehicle width) through formatClaim. The numeric difference is derived from the existing model, not another dataset.
- Skyline: deterministic window details; object dimensions, kerb locations, proposal inputs and metre-to-pixel equations unchanged.
- Fixed a real layout-timing defect found by repeated screenshots: paint current captions before reading drawing geometry, and remeasure after local fonts settle. This prevents earlier-beat text layout affecting the next drawing.
- New local src/atmosphere.js contains only presentation helpers. No new dependency, remote resource, clock-driven loop or second scroll driver. P07 not started.

### PASS — current verification

Chrome, headless, installed local browser:

- Six beats at 320x568, 375x780, 768x1024, 1440x900 and 2560x1440. No horizontal overflow; footer remains inside the viewport.
- At 320x568, 375x780 and 1440x900: all three presets, all four sliders at minimum and maximum, constant total width, three warnings when a single use takes the whole width, and Reset to each selected preset PASS.
- Text-route round trip and reduced-motion route/preset selection PASS at those three sizes. No page errors.
- Single-section scales remain 14.577778, 17.083333, 34.986667, 65.6 and 116.622222 CSS px/m at the five widths. Anchor vehicle/total ratio remains 12.2/18. Comparison still uses its unchanged shared scale.
- Same trade progress after reload: byte-identical canvas after the layout fix. Coda remains byte-identical after a delay.
- External requests blocked throughout the final capture run; after loading, Chrome offline mode still allowed scenario selection and keyboard slider editing. PASS.
- Refreshed all six named PNGs in docs/screenshots at the previously documented positions. Reviewed desktop opening, budget, anchor, comparison, text route and mobile anchor; also checked a 320px comparison capture. Scale bars, sources and comparison readouts remain visible.
- `node --test tests/allocation.mjs`: 4 tests PASS.
- `node tools/vectors.mjs`: All vectors pass.
- `node tools/probe.mjs . --checks 6,7,8,9,10,11,12`: PASS.
- `node tools/probe.mjs .`: 12/12 PASS (8 commits at verification).
- `git diff --check`: PASS.

P06 implementation, automated verification and six refreshed captures complete. Final visual changes were verified by Codex. Independent student review of this latest revision is not claimed; Ece's earlier successful interaction report remains distinct. No commit or push performed for this refinement.
