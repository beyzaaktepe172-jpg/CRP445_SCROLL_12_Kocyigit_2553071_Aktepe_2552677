# docs/RECOVERY.md

<!--
WHAT WE BROKE, AND WHAT WE LEARNED. Evidence, not narrative. Four lines minimum;
the checker counts non-empty lines, and a heading is not evidence.

Write this in P10 when you break the page on purpose, and again after any real
failure you fixed.
-->

Status: NOT_RUN (P10). No failures have been deliberately induced yet.

## Failure 1 — , in one line

**How we broke it:** the exact edit or command.

**What we saw:** the error, the blank scene, the wrong number. Quote it.

**What fixed it:** the change, and where.

**What we changed so it cannot happen again:** a test, a guard, a comment, or a
line in `AGENTS.md`.

---

## Failure 2 — 

**How we broke it:**

**What we saw:**

**What fixed it:**

**What we changed so it cannot happen again:**

---

## The five-minute drill

Do this at the end of P10, with one person out of the room:

1. Open a fresh session in the folder.
2. Ask it: "what is the claim, what port, and which phase?"
3. It must name all three from `context/ANTI_AMNESIA.md` alone.
4. Run `node tools/probe.mjs .` and `node tools/vectors.mjs`.
5. Write the result here.

| date | who ran it | claim named | port named | phase named | probe |
|---|---|---|---|---|---|
| | | | | | |
