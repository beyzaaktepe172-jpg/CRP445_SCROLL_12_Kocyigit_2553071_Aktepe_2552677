# P09 accessibility — technical PASS

Scope: driver Ece, reviewer Beyza; executable checks delegated to Codex. Ece reports checking the page and confirms all functions work; she authorizes finalization, commit and GitHub push.

Fixed missing Escape handling and focus transfer when switching routes. Opening the text route focuses its region; Escape/back returns focus to the visible route toggle. Interactive inputs retain their own arrow-key behavior. Added the previously documented planning objection and model limitation to the readable route and referenced it as the stage description; fixed card sentences and numbers unchanged.

Evidence: P09_audit.json contains raw keyboard traversal, AX inspector roles/names/values, visible-text contrast, text-route content, reduced-motion result and five viewport results. P09_measure.cjs reproduces the audit using this machine's Chrome/playwright-core paths.

PASS: first Tab/skip, Enter, Escape, focus visibility on every interactive stop, no trap, select/reset/range reachability, Home/End/ArrowLeft, text-mode control with reduced motion. PASS: named AX controls and numeric slider values. PASS: both routes' text contrast (11.98:1 ink, 4.79:1 accent, 5.37:1 warning). PASS: 320/375/768/1440/2560 widths, no horizontal overflow, 68 % readable. PASS: reduced-motion reload keeps six beats, identical data/source and functional controls. No page errors. This uses an accessibility inspector; VoiceOver/NVDA testing is not claimed.

Full probe: 12/12 PASS. Allocation tests: 4/4 PASS. Ece reports final page review PASS; driver Ece/reviewer Beyza remain as assigned. Commands were executed by Codex at Ece’s request; a separate student command rerun is not claimed. P09 finalized; P10 not started.
