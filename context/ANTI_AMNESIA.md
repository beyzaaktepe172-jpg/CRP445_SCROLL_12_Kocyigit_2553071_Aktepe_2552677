# Recovery — Case 12

- Port: localhost:5412
- Claim: street.vehicle_share = 68 %
- Source: Measured cross-sections, ten streets, share of right-of-way width
- Current: P10 finalized; Ece reports the page checked and working.
- First unchecked phase: P11 package (NOT_RUN; do not start automatically).

Read only these first:
1. AGENTS.md — non-negotiables and commands.
2. context/PLAN.md — verify the live phase before acting.
3. docs/SPEC.md — fixed card boundary.
4. context/LEDGER.md — decisions before changing them.

The argument lives in story.json; engine.js resolves, app.js displays.
All story figures use formatClaim(), including the readable route.
Measured total and vehicle width are card inputs; proposals are hypothetical.
Never add a dataset, change the fixed beats or edit a checker to pass a test.
The local JSON import is permitted; no external runtime dependency is allowed.

Run from the project folder:
- node tools/serve.mjs — local page, no build step.
- node tools/vectors.mjs — expect All vectors pass.
- node tools/probe.mjs . — expect 12/12, exit 0.
- node --test tests/allocation.mjs — allocation regression tests.

If startup fails, read the visible error; do not invent a number or hide it.
See docs/RECOVERY.md for source/end/JSON/key faults and text-route recovery.
Preserve local edits before replacing files; fix the named field against the card.
Rerun vectors and full probe after restoring a valid dataset.
The no-motion route is complete and reachable by skip link or Read as text.
Escape returns from it to the visible stage toggle.

P08/P09 are committed. P10 finalized with commit/push authorization; see Git history.
Driver Ece; reviewer Beyza. Automated/browser tests were executed by Codex.
Fresh-agent and partner-out-of-room drills have not been claimed performed.
