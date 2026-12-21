# AGENTS.md

<!--
CONSTITUTION. One page, maximum. Imperative sentences, no background reading.
This is the first file every agent session must read.

Fill in the CAPITALS and delete this comment when you are done.
-->

## What this is

A scroll-driven data story for CRP445. One page, one argument, one measured
number. No framework, no network, no server, no build step.

**Case 12 — Street Width Is a Policy** (from your card)

## Commands

```
node tools/serve.mjs        # serves on http://localhost:5412
node tools/vectors.mjs      # the three card vectors, no browser
node tools/probe.mjs .      # the twelve checks
```

## Non-negotiables

- Never type a story number into `index.html`, `src/app.js` or `styles/stage.css`.
  Every printed value comes from `story.json` through `formatClaim()`.
- Never fetch anything at runtime. The page must open with the network off.
- Never let the renderer decide the story. `src/engine.js` resolves; `src/app.js`
  displays. No second opinion about where the reader is.
- Never leave a beat without a `line`. A scroll with no sentence is decoration.
- Never add a second data source. Derive from the dataset on the card, and say so
  in the claim's source line.
- If you do not know what phase we are in, read `context/ANTI_AMNESIA.md` first.

## Where the truth lives

| Question | File |
|---|---|
| what is this project | this file |
| what are we doing now | `context/PLAN.md` |
| why did we decide that | `context/LEDGER.md` |
| what did we learn about this machine | `context/MEMORY.md` |
| how do I do a specific task | `context/SKILLS.md` |
| what did we ask an agent, and what happened | `prompts/PROMPTS.md` |
| I am lost | `context/ANTI_AMNESIA.md` |
| the argument itself | `story.json` |
| the card's boundary | `docs/SPEC.md` |
