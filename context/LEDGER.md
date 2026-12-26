# Decisions

## 2026-12-21 One measured section, not multiple streets
Chosen: scale the card's cross-section and use an allocation bar.
Rejected: additional measured streets, building facades and decorative scenes.
Because: the card permits one scaled section and prohibits a second data source. The team prefers a simple design.
Undo cost: low now, high after P02.

## 2026-12-21 Reallocation, not traffic prediction
Chosen: hold total width constant and test how an alternative allocation changes available space.
Rejected: treating the remaining width as a measured sidewalk, or claiming a traffic forecast.
Because: the card supplies widths, not a measured sidewalk breakdown or traffic model.
Undo cost: low now, medium after P03.

## 2026-12-21 Invalid allocation
Chosen: reject negative widths and widths beyond the total; retain last valid state and show error.
Rejected: silently clamping invalid inputs.
Because: the team wants a visible rejection and auditable total.
Undo cost: low before P03.


## 2026-12-23 P02 one section, one parameter
Taken from Mapping the Shadows (Techniques Atlas): hold geometry fixed and change one parameter. Refused from Lusion: the maximal studio effects and asset pipeline; the Atlas explicitly offers nothing structural to borrow. Read the Atlas accounts, not the live reference sites. One width-based scale serves kerbs, ticks, vehicle band and scale bar. Remaining space is other uses, not an invented measured footway. The street board's default transfer is one SI metre and is explicitly hypothetical. No typography polish or P03 fault testing in this phase.

## 2026-12-24 P03 allocation
Use the measured section for the baseline and the trade claim for the hypothetical transfer. Subtract in tenths of a metre so both displayed widths always sum to the kerb-to-kerb total. Reject out-of-range inputs before rounding. Reset restores the example at the current scroll position.

## 2026-12-24 P04 typography
The revised user palette supersedes the terracotta draft. Use Outfit Bold for headings, Urbanist for copy and mono for section dimensions. Bundle both requested fonts and OFL licenses locally. Show yellow only for hypothetical released vehicle width. Planting symbols and paving illustrate other uses without introducing measured widths.

## 2026-12-24 P05 motion
Use engine easing and no autonomous animation. Keep kerbs and measured claims fixed. Draw continuous transfer geometry while formatting readouts at claim precision. A dashed line retains the measured split. Reduced motion opens the full text route and uses settled scenes on explicit return.

## 2026-12-24 P06 section illustration
Keep the horizontal boundaries tied to the existing scale. Use silhouettes and a light skyline as context. The street furniture and plantings carry no independent measurements. Keep the yellow bicycle symbol inside the hypothetical transfer.

## 2026-12-25 P06 comparison revision
The user requested two equal-scale views and three editable hypothetical proposals. Supersedes the earlier P03 single-control reset and P04 assumption that all released width goes to cycling. The measured remainder stays undivided. Each proposal explicitly assigns all four uses and reset restores the selected preset. See docs/evidence/P06_craft.md for the P02-P05 adjustments and allocation assumptions.

## 2026-12-25 P06 earlier two-sided draft (superseded)

The requested preset totals supersede the earlier weighting examples. See [P06 evidence](../docs/evidence/P06_craft.md) for the exact allocations. Preserve the six beats and the measured 68 % anchor. The trade passes through the original one-metre example and continues to Balanced Street. Compare the full vehicle widths across equal scales. A dashed line at a common origin would misrepresent the shift created by the new left sidewalk.

Each proposed section runs from sidewalk through planting, vehicles, cycling and planting to the opposite sidewalk. Walking and green totals are split equally. The project target is **2 m clear per side**. The warning uses half the actual walking allocation before rounding. Keep zero and sub-target values available for mathematical tests. No preset or warning certifies legal compliance or physical feasibility.

Use a single navy silhouette for the walker and the car. The windscreen and headlamps are cutouts. Keep the bicycle and tree artwork. Fixed metre-based footprints prevent misleading changes in apparent object size. Omit symbols that do not fit and preserve the width labels.

### Research rationale, separate from measured evidence

- [Gerike et al. (2021), Built Environment Determinants of Pedestrian Activities and Their Consideration in Urban Street Design](https://doi.org/10.3390/su13169362) discuss streets as routes for movement and as places for other activities. Giving walking its own explicit allocation on both sides makes that function visible when competing uses change.
- [Talavera-Garcia and Perez-Campana (2021), Applying a Pedestrian Level of Service in the Context of Social Distancing: The Case of the City of Madrid](https://pmc.ncbi.nlm.nih.gov/articles/PMC8583608/) examine pedestrian flow and available pavement width, including the difficulty of accounting for obstacles. The design therefore excludes planting strips from the clear walking calculation. This simplified comparison does not model pedestrian flow or temporary obstacles.

The target and preset widths come from the project brief. Neither paper supplies the threshold, the presets or data for the measured claim. The application uses the original ten-street dataset only and makes no runtime requests for these papers.

## 2026-12-25 P06 final single-sidewalk correction

This decision supersedes the two-sided sidewalk, per-side calculation and previous presets. The user specified one sidewalk along the right edge, one separate planting strip, a two-way cycle track and a two-way vehicle corridor. All proposals retain 18 m and use 6.7 m for vehicles. Walking, cycling and planting widths vary by design as recorded in [P06 evidence](../docs/evidence/P06_craft.md). The original ten-street source and 68 % measured claim are unchanged. The hatched remainder has no assumed measured breakdown.

### Project criteria and design guidance

The [Global Street Design Guide](https://globaldesigningcities.org/publication/global-street-design-guide/) provides the design context. All four warning thresholds are project choices. They are not statutory minima or evidence that a real site accommodates a particular vehicle.

- **Two-way vehicle space, 6.7 m.** [NACTO, Lane Width](https://nacto.org/publication/urban-street-design-guide/street-design-elements/lane-width/) allows one 11-foot lane per direction on designated truck or transit routes. Together those widths convert to 6.7056 m, rounded to 6.7 m for this concept. The vehicle icon does not assert an existing lane count. Turning paths and clearances would need separate evaluation.
- **Clear walking space, 2 m.** [GDCI, Sidewalks](https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-pedestrians/sidewalks/) distinguishes the clear path from furniture and tree pits. Its residential range of 1.8 to 2.4 m provides context for this target. Use the complete walking allocation once.
- **Two-way cycling, 3 m.** [GDCI, Cycleway Geometry](https://globaldesigningcities.org/publication/global-street-design-guide/designing-streets-people/designing-for-cyclists/cycle-facilities/geometry/) describes bidirectional tracks on one side with a dashed directional marking. The brief sets the width. This diagram does not establish traffic separation or buffer requirements.
- **Planting, 1.5 m.** Following the GDCI distinction between clear walking space and furnishings, keep the trunk in a dedicated strip. The brief sets this target. Species, root volume and utilities are outside this width exercise.

Each warning is independent, appears below its threshold and clears at equality. Preserve mathematical limits even when several warnings appear. Stable drawing dimensions follow the shared metre scale. An object without space for its footprint disappears instead of changing size. The design references stay in documentation only.

### P06 comparison refinement, 2026-12-25

Balanced Street moves 1 m from planting to the single clear sidewalk. Walking increases to 5.3 m and the separate planting strip retains 2.5 m, a metre above the project's warning threshold. Vehicle and cycling widths remain 6.7 m and 3.5 m.

[Jim (2013)](https://doi.org/10.1007/s11252-012-0268-x) discusses soil constraints on urban trees in compact cities. [North et al. (2017)](https://doi.org/10.1016/j.ufug.2017.03.029) found that planting-space width influenced street tree growth after sidewalk replacement. Reserving a distinct strip makes room for roots alongside a clear walking path. Width alone cannot establish usable soil volume or tree suitability. Both 2.5 m and the 1.5 m warning threshold are project choices. These papers inform the design only and supply no measured case data.

Both rulers share the smaller panel's pixels per metre, with thin #8BA4BC ticks every metre. Narrow displays space the numbers farther apart and match segment swatches to the controls. Manual edits show Custom Scenario until a preset is selected or Reset restores the last selection. Orange icons and text flag shortfalls without covering the section colours.


## 2026-12-25 P06 visual enrichment

Chosen: borrow Lusion's emphasis on a deliberate visual stage and varying visual focus, using an editorial opening, light drafting field, strong anchor badge and a width-transfer marker. Keep the existing local fonts, palette, measured kerbs, data and equal-scale comparison. The drafting grid and window details are illustrative, not survey evidence. The transfer marker uses existing measured/proposed widths.
Rejected: camera zoom on the measured section, copied portfolio assets, heavy 3D dependencies, autoplay loops and effects behind labels. The visual treatment must leave the ruler and reading route legible. Lusion reference: https://lusion.co/ (earlier accessible official text describes design, motion, 3D and interactive experiences); no claim of copying or fully reproducing its live effects.
Verification: five-width browser/capture run, three-width full control run, offline, reduced-motion route and deterministic screenshots PASS. A font/caption layout race was detected and corrected. No P07 work.


## P08 — local warning icon
Chosen: preserve the layout and replace the cold fallback-font warning glyph with an inline SVG mask in currentColor.
Rejected: rebuilding the control layout, changing fonts or hiding warnings. Those experiments did not reliably remove the task.
Because: both final 4x CPU cold scrolls have zero long tasks; the warning remains visible offline at all five widths.
Undo cost: low; restore the CSS pseudo-element, but the measured fallback delay can return.
