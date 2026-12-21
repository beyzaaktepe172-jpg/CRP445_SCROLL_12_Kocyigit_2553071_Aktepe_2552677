# P00 setup protocol for Case 12 -- Street Width Is a Policy

Copy this file into your student repository as `SETUP_PROMPT.md`, then add one
paragraph of your own before you run it: the decision you intend to defend. The
course package stays in a separate folder. The assistant runs this as a
conversation inside your repository.

## 1. Interview, with the repository held read-only

Ask one question per reply, then wait for the answer. Do not infer a person, a
source, a test or an approval from the files. If an answer is unresolved, record
exactly which claim is blocked.

1. **team** -- who are the two students, and who drives first?
2. **tool** -- which assistant and which environment (IDE, CLI, desktop app)?
3. **claim** -- in your own words, what does `street.vehicle_share` measure, and why
   does it matter to the question: Who is the street actually for?
4. **dataset** -- which part of the named dataset will you actually read, and
   which part will you quote from the card?
5. **scene** -- the card permits this technique: *A scaled section, drawn once, with a draggable allocation bar.*. How will you
   execute it, and what will you cut?
6. **boundary** -- name your own test case: input, expected result, and the
   independent way you will check it.
7. **rejection** -- which malformed input should the page refuse, and what
   remains visible when it does?
8. **counter-argument** -- what is the strongest objection to your claim, and who
   would make it?

Summarise the eight answers and the destination paths. **Pause for explicit
approval** before creating any file. If files appear before you have answered all
eight, stop and start again.

## 2. Create the working repository, after approval

Create, and nothing else:

```
AGENTS.md
README.md
.gitignore
index.html
src/engine.js
src/app.js
styles/stage.css
story.json
tools/serve.mjs
tools/vectors.mjs
tools/probe.mjs
context/PLAN.md
context/SKILLS.md
context/MEMORY.md
context/ANTI_AMNESIA.md
context/LEDGER.md
prompts/PROMPTS.md
docs/SPEC.md
docs/TEAM.md
docs/HANDCHECK.md
docs/RECOVERY.md
docs/AUDIT.md
reference/case_12.json
docs/screenshots/
docs/evidence/
```

Copy the scaffold files from the course package's `starter/` folder. Then replace
their data with this case's, exactly as printed below.

## 3. This case's data, verbatim

**Question.** Who is the street actually for?

**Dataset.** Right-of-way sections from ten streets, measured kerb to kerb, with mode share.

**Anchor claim.** key `street.vehicle_share`, value `68`,
unit `%`, source `Measured cross-sections, ten streets, share of right-of-way width`.

**The six beats.** Name, share, start, end, and the line. The spans are
contiguous and the shares sum to 1.000.

| # | name | share | start | end | line |
|---|---|---|---|---|---|
| 1 | Cold open | 14 % | 0.00 | 0.14 | One street, measured, at eight in the morning. |
| 2 | The section | 19 % | 0.14 | 0.33 | Kerb to kerb, in metres, nothing hidden. |
| 3 | The budget | 18 % | 0.33 | 0.51 | Width is allocated before anybody argues. |
| 4 | The number | 17 % | 0.51 | 0.68 | Sixty-eight per cent to the moving lane. |
| 5 | The trade | 18 % | 0.68 | 0.86 | Give a metre back. Show what changes. |
| 6 | Coda | 14 % | 0.86 | 1.00 | Nobody decided this street. It accumulated. |

**The three vectors.** Progress resolves to the beat index, numbered from 0:

- progress 0.00 -> beat 0
- progress 0.63 -> beat 3
- progress 1.00 -> beat 5

**The legal scene.** A scaled section, drawn once, with a draggable allocation bar.

**The trap.** Drawing the section without the kerb line, so the numbers cannot be checked.

## 4. Write the twelve phase drafts

Write one file per phase, `prompts/P01_spine.md` through `prompts/P11_package.md`,
using the phase list in `context/PLAN.md`. Each draft must name its goal, its
writable paths, its gate command and its evidence location. Do **not** write
program code in P00. Do **not** fill in the pair's own boundary case, their
counter-argument, or their hand check: those are the pair's work.

## 5. Verify and stop

Confirm that the expected files exist, and that `node tools/vectors.mjs` ends
with `All vectors pass.` Report the files created, the unresolved facts, and the
exact next prompt. End after P00. The pair reviews the diff and decides when to
start P01.

## Decision we intend to defend

We want to show that the share of street width given to moving vehicles reflects a planning priority. Reducing that share can make room for other uses without increasing the total width. We will use a scaled section and an allocation bar rather than decorative buildings.

## Interview record — 2026-12-21

1. **Team:** Ece Koçyiğit (2553071) and Beyza Aktepe (2552677). First driver: undecided; team role assignment is blocked until they agree.
2. **Tool:** Codex CLI (terminal) agreed for development. Second door not yet selected; at least two doors must each be used for three phases. Actual P00: ChatGPT with a connected workspace.
3. **Claim:** The fact that 68% of the street width is allocated to moving vehicles shows that cars are prioritized over other street users. We want to explore how changing this distribution could create more space for pedestrians and other uses.
4. **Dataset:** We will use the street width and moving-lane width from the story card, calculate the remaining width and explore alternative allocations. The individual ten-street observations and their mode shares are not supplied; do not invent them. The remaining width is not necessarily all pavement.
5. **Scene:** Draw a scaled street section with visible kerb lines and a draggable allocation bar. Show how reducing vehicle width makes more room for other uses. Omit building facades and unnecessary surroundings. Include a scale bar.
6. **Boundary:** Input: vehicle allocation 0 m. Expected: all 18 m remains available for other uses; total width stays 18 m. Independent check: arithmetic and a scale-bar measurement. This is a hypothetical model test, not a design recommendation.
7. **Rejection:** Refuse a negative vehicle width or a width exceeding the total. Show an error and retain the last valid section.
8. **Counter-argument:** A transport planner might argue that reallocating road space causes congestion. But narrowing the road can be a conscious choice to discourage private car use and encourage alternatives. The goal is not to maximize vehicle capacity but to share the street more fairly; the width-only model cannot predict actual traffic outcomes.

Scaffold approved in conversation. First driver remains undecided.
