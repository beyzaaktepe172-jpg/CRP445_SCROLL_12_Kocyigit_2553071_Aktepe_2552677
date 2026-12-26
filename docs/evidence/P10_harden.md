# P10 hardening — technical PASS

Driver Ece; reviewer Beyza. Browser/terminal testing performed by Codex as delegated; Ece reports checking the page and everything working; commit/push authorized.

## Fault injection and recovery

Five disposable filesystem copies; untouched originals verified by SHA-256 before/after for story.json, src/engine.js, src/app.js, stylesheet and reference card. Chrome 159 headless, 1440×900. Cases and exact messages/probe output stored in P10_faults.json.

1. Remove source: startup refuses and names street.vehicle_share/source; probe checks 6–12 exit 2.
2. Final beat end 0.98: startup refuses with last beat must end at 1; probe exit 2.
3. Missing JSON: startup refuses with explicit missing module URL; probe exit 4.
4. Reduced motion off: Read as text still opens full claims/source route; subset probe exit 0. This follows the course's OS-preference test; no argument is removed merely because motion is allowed.
5. Rename claim key only: startup refuses and names missing anchor/printed claim; probe exit 2.

Restored the original valid JSON in every copy. All five browser reloads return Cold open; all five restored subset probes exit 0. No uncaught page exceptions. Originals unchanged; no runtime fix needed. No checker/card alteration.

## Recovery documentation

Replaced stale P01 recovery state with accurate port (5412), claim (street.vehicle_share = 68 %), source, P10 technical completion/final-review status and first unchecked P11 (not started). Short recovery instructions identify the right files and gates.

A separate stateless process reads only ANTI_AMNESIA.md, extracting port, claim and current/next phase; P10_coldstart.json records PASS. This is a recovery-file sanity check, not a newly spawned AI-agent test. A fresh-agent session and partner-out-of-room drill are NOT_RUN and not attributed to students. Ece delegated technical execution; Ece reports final page check PASS; commit/push authorized.

## Final original-project gates

Vectors PASS (exit 0), full probe 12/12 PASS (exit 0), allocation tests 4/4 PASS. Code/data unchanged. P10 finalized after Ece reports the page checked and working; commit/push authorized. Automated test authorship and unperformed separate drills remain explicitly disclosed. P11 not started.
