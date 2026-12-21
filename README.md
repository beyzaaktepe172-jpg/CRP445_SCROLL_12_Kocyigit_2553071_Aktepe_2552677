# Case 12 - Street Width Is a Policy

A scroll-driven data story for CRP445, built by
Ece Koçyiğit and Beyza Aktepe.

**The question.** Who is the street actually for?

**The claim.** `street.vehicle_share` = 68 %

## Run it

```
node tools/serve.mjs        # http://localhost:5412
node tools/vectors.mjs      # the card's three vectors
node tools/probe.mjs .      # the twelve checks
```

## Read it

`docs/SPEC.md` is the card's boundary. `context/PLAN.md` says where we are.
`context/ANTI_AMNESIA.md` says what to read if you are new.

## The rule we do not break

Every number printed on the page comes from `story.json`. There is no second
path, and `tools/probe.mjs` check nine knows if there were.
