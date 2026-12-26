# P10 recovery — technical PASS

Driver Ece Koçyiğit; assigned reviewer Beyza Aktepe. Tests performed by Codex at Ece's request; Ece reports checking the page and everything working; commit/push authorized.

All faults were induced in disposable filesystem copies under the path in P10_faults.json. The originals were never changed; before/after SHA-256 hashes of story, engine, renderer, stylesheet and card are identical. No deliberate fault remains in the working project.

## Remove anchor source

Observed browser output:

```text
story.json failed the claims audit:
- claim street.vehicle_share: no source
```

Checks 6–12 exit: 2. Uncaught page errors: 0. Recovery: restore the valid field/file from the unmodified original copy, then rerun vectors and full probe. Existing startup audit catches the fault and the page displays the reason; no new runtime guard was necessary. The valid JSON was actually restored in this copy; browser reload returned Cold open and checks 6–12 exited 0.

## Set last beat end to 0.98

Observed browser output:

```text
story.json failed the claims audit:
- last beat must end at 1
```

Checks 6–12 exit: 2. Uncaught page errors: 0. Recovery: restore the valid field/file from the unmodified original copy, then rerun vectors and full probe. Existing startup audit catches the fault and the page displays the reason; no new runtime guard was necessary. The valid JSON was actually restored in this copy; browser reload returned Cold open and checks 6–12 exited 0.

## Remove story.json

Observed browser output:

```text
Failed to fetch dynamically imported module: http://localhost:5497/story.json
```

Checks 6–12 exit: 4. Uncaught page errors: 0. Recovery: restore the valid field/file from the unmodified original copy, then rerun vectors and full probe. Existing startup audit catches the fault and the page displays the reason; no new runtime guard was necessary. The valid JSON was actually restored in this copy; browser reload returned Cold open and checks 6–12 exited 0.

## Turn reduced motion off; use text toggle

Observed browser output:

```text
Text route opened; 68 % and the original source remain visible.
```

Checks 6–12 exit: 0. Uncaught page errors: 0. Recovery: both reading routes remain available independently of OS motion preference; the valid JSON was recopied and browser reload/checks 6–12 passed.

## Rename anchor key without updating references

Observed browser output:

```text
story.json failed the claims audit:
- story.anchor "street.vehicle_share" is not in claims
- printed claim "street.vehicle_share" is not defined
```

Checks 6–12 exit: 2. Uncaught page errors: 0. Recovery: restore the valid field/file from the unmodified original copy, then rerun vectors and full probe. Existing startup audit catches the fault and the page displays the reason; no new runtime guard was necessary. The valid JSON was actually restored in this copy; browser reload returned Cold open and checks 6–12 exited 0.

## Cold-start instructions

ANTI_AMNESIA.md previously said P01 was next; corrected to the live port, claim, source and P10/P11 boundary. A separate stateless process reads only that file and extracts the required facts; P10_coldstart.json records the output. This is an automated recovery-file check, not a fresh AI-agent session or a partner-out-of-room drill.

## Five-minute human drill — not independently observed

Open the project with only ANTI_AMNESIA.md; state port/claim/current state; compare with PLAN. Run vectors and probe in a terminal and review the failure table. The user has delegated technical execution, so no student terminal run or absent-partner exercise is fabricated.

Final original-project gates: vectors PASS, full probe 12/12, allocation tests 4/4. No implementation changes or P11 work. Finalization and commit/push explicitly authorized by Ece.
