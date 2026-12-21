# docs/SPEC.md

<!--
THE CARD'S BOUNDARY. Copy your card's numbers into this file and then treat it
as read-only. If you need to change something here, the change goes through
LEDGER.md first.

Fill in the CAPITALS from your printed card. Do not retype from memory.
-->

## Identity

| field | value |
|---|---|
| case | 12 |
| title | Street Width Is a Policy |
| family | Cities and movement |
| port | localhost:5412 |
| question | Who is the street actually for? |

## The dataset

Right-of-way sections from ten streets, measured kerb to kerb, with mode share.

Derived figures are allowed. A second source is not. If a number needs a source
the card does not name, it does not go on the page.

## The anchor claim

| field | value |
|---|---|
| key | `street.vehicle_share` |
| value | `68` |
| unit | `%` |
| digits | `0` |
| label | `share of street width for vehicles` |
| source | `Measured cross-sections, ten streets, share of right-of-way width` |

## The six beats

| # | name | share | start | end | the line |
|---|---|---|---|---|---|
| 1 | Cold open | 14 % | 0.00 | 0.14 | One street, measured, at eight in the morning. |
| 2 | The section | 19 % | 0.14 | 0.33 | Kerb to kerb, in metres, nothing hidden. |
| 3 | The budget | 18 % | 0.33 | 0.51 | Width is allocated before anybody argues. |
| 4 | The number | 17 % | 0.51 | 0.68 | Sixty-eight per cent to the moving lane. |
| 5 | The trade | 18 % | 0.68 | 0.86 | Give a metre back. Show what changes. |
| 6 | Coda | 14 % | 0.86 | 1.00 | Nobody decided this street. It accumulated. |

The shares sum to 1.000 and the spans are contiguous. If you edit one number,
edit the two that touch it, and update `reference/case_12.json` only if the card
itself changed.

## The card's three vectors

| progress | expected beat |
|---|---|
| 0.00 | 0 |
| 0.63 | 3 |
| 1.00 | 5 |

## The legal scene

A scaled section, drawn once, with a draggable allocation bar.

## The trap

Drawing the section without the kerb line, so the numbers cannot be checked.

## What is ours

- the scene's execution, within the legal technique
- the type system: scale, measure, weight, one accent colour
- the pacing inside each beat
- the counter-argument, and the closing sentence
- everything at 375 px
