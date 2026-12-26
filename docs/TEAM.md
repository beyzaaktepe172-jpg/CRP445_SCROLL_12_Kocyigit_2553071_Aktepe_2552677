# docs/TEAM.md

<!--
WHO DID WHAT. Two names, two roles, and the rotation. The marker reads this to
check that both members worked on both halves, and that the demo is not one
person's performance.
-->

## Members

| | name | student ID | GitHub handle |
|---|---|---|---|
| A | Ece Koçyiğit | 2553071 | zecekocyigit |
| B | Beyza Aktepe | 2552677 | not yet confirmed |

P01 driver: Beyza Aktepe; reviewer: Ece Koçyiğit (confirmed 2026-12-23). Ece independently reran the vectors successfully; Codex completed the content/diff inspection at her request (2026-12-23). P00 roles and future rotation remain unconfirmed.

## Roles

| phase | driver (writes) | reviewer (reads the diff) |
|---|---|---|
| P00 setup | | |
| P01 spine | Beyza Aktepe | Ece Koçyiğit — independent vectors PASS; content/diff inspection delegated to Codex |
| P02 stage | Ece Koçyiğit — Codex implementation assistance | Beyza Aktepe — page/diff review confirmed by Ece; gates run by Codex at Ece’s request, not by Beyza |
| P03 data | Codex implementation assistance, student driver unconfirmed | Codex reviewed the diff and ran the gates. Independent student review unverified. |
| P04 type | Codex implementation assistance, student driver unconfirmed | Codex verified the layout and gates. Independent student review and rerun pending. |
| P05 motion | Codex implementation assistance, student driver unconfirmed | Codex ran browser checks and gates. Independent student review and gate rerun pending. |
| P06 craft | Codex implementation assistance, student driver unconfirmed | Codex ran browser checks and gates. Independent student review and gate rerun pending. |
| P07 claim check | Ece Koçyiğit — reported calculator calculation; Codex documentation support | Beyza Aktepe — Excel calculation reported by Ece; student command/diff review unverified |
| P08 performance | Ece Koçyiğit — Codex implementation/profiling assistance | Beyza Aktepe — reviewer confirmed by Ece; Ece reports page and measurements checked; automated gates run by Codex |
| P09 accessibility | Ece Koçyiğit — delegated implementation/checks to Codex | Beyza Aktepe — assigned reviewer; Ece reports final page check PASS. Codex performed browser/AX/contrast/keyboard tests |
| P10 harden | Ece Koçyiğit — delegated fault tests/recovery updates to Codex | Beyza Aktepe — assigned reviewer; Ece reports final page check PASS; Codex performed automated/browser checks |
| P11 package | | |

The rotation is not a formality: the person who did **not** write a phase runs
its gate. If both names are on every phase and neither reviewed, say so honestly
--- the reviewer column being empty is a finding the marker will ask about.

## Planned doors

Codex CLI is agreed for development. A second door and phase rotation still need confirmation. This P00 interview and scaffold were prepared in ChatGPT with a connected workspace; do not count this as CLI use.

## Doors used

| door | phases | which agent tool |
|---|---|---|
| IDE | | |
| CLI | | |
| app | | |

At least two doors, each for at least three phases. Write the phases, not the
word "yes".

## The demo

| part | who speaks |
|---|---|
| the argument, in ninety seconds | |
| the live edit | |
| the questions | |

## What each of us can explain without notes

| topic | A | B |
|---|---|---|
| why the claim is load-bearing | | |
| how `resolve()` decides the beat | | |
| where the reduced-motion route comes from | | |
| what check nine actually reads | | |
| the one decision we rejected | | |
