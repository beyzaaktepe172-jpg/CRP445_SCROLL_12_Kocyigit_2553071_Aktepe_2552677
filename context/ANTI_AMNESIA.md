# context/ANTI_AMNESIA.md

<!--
RECOVERY PROTOCOL. Not a log. The shortest path from "fresh agent, no context"
to "agent that can work here".

Target: forty lines. Check ten and the demo rely on this file being true. If a
stranger cannot say the three sentences below back to you after reading it, the
file is incomplete — fix the file, not the stranger.

Delete the CAPITALS and the examples, put your own values in.
-->

## Read in this order

1. `AGENTS.md` — the constitution, one page
2. `context/PLAN.md` — the first unchecked box is where we are
3. `context/LEDGER.md` — why it is built this way
4. `docs/SPEC.md` — the card's boundary
5. The three sentences below

Do **not** read `MEMORY.md` or `PROMPTS.md` first. They are long and they will
tell you about phases we have finished.

## The three sentences you must be able to say back

- This page runs on **localhost:5412** and serves one document plus one module.
- The claim is **street.vehicle_share = 68 %**, and its source line says
  **Measured cross-sections, ten streets, share of right-of-way width**.
- P00 scaffold prepared; P01 is next after student review and the P00 commit.

## If you cannot say them back

The file is incomplete. Rewrite it before writing code:

1. Find the port: `AGENTS.md`, then `tools/serve.mjs`.
2. Find the claim: `story.json`, the object `story.anchor` names.
3. Find the phase: the first `- [ ]` in `context/PLAN.md`.

## What you may not do without reading LEDGER.md first

- change the anchor claim's value or its source
- change a beat's `start` or `end`
- add a second data source
- add a dependency, a font, or a remote URL
- rename a field that `tools/probe.mjs` reads: `beats`, `claims`, `anchor`,
  `schema`, or any field inside a claim

## The two commands that tell you where you stand

```
node tools/vectors.mjs     # the card's three vectors; ends with "All vectors pass."
node tools/probe.mjs .     # the twelve checks; exit code 0 is a clean pass
```

## If a command fails and you do not know why

Read the failure line, not the stack. `probe.mjs` names the check, the file and
the field. That is usually enough. If it is not, `--json` gives the same
information in a form you can search.
