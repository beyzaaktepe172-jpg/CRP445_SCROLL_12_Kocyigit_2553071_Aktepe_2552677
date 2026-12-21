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
