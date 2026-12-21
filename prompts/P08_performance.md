# P08 — Performance (draft, NOT_RUN)

Read AGENTS.md, context/PLAN.md, docs/SPEC.md and the studio guide for this phase. Stop unless this is the first unchecked phase.

Case 12: Street Width Is a Policy. Question: Who is the street actually for?
Dataset: Right-of-way sections from ten streets, measured kerb to kerb, with mode share.
Anchor: `street.vehicle_share` = 68 %, source: Measured cross-sections, ten streets, share of right-of-way width.
Exact beats: Cold open 14%, The section 19%, The budget 18%, The number 17%, The trade 18%, Coda 14%.
Legal scene: A scaled section, drawn once, with a draggable allocation bar. Trap: Drawing the section without the kerb line, so the numbers cannot be checked.

Goal: Measure first-load bytes, 4x CPU, 30-second scroll frame time and long tasks. Only optimize after measurement; record before/after and actual environment.

Writable implementation paths: src/, docs/evidence/. Only phase bookkeeping in context/PLAN.md, context/LEDGER.md, context/MEMORY.md, prompts/PROMPTS.md, docs/TEAM.md and evidence at docs/evidence/P08_performance.md as needed. No other phase work.
No typed story numerals or second data source. No remote runtime dependencies. Do not modify the reference contract or checker to pass a gate.

Gate: `node tools/probe.mjs . --checks 11,12` and the phase-specific manual evidence described in the goal. Record actual output and observations at docs/evidence/P08_performance.md, distinguish PASS/FAIL/NOT_RUN. For subset checks, run full probe before commit and explain existing failures. Review diff and let the other student run gate. Stop after this phase; do not commit on their behalf before review.
