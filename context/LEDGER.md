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
