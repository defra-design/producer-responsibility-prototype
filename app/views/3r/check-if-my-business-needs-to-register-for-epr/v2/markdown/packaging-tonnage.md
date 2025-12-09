# Packaging Tonnage

## Page Title
How much packaging did you handle last year? – GOV.UK

## Purpose
Collects the total weight of packaging handled to determine which producer threshold the organisation meets.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v2/packaging-tonnage`

## Question
**How much packaging did you handle last year?**

## Hint Text
This is the total weight of all packaging your organisation imported or supplied to the UK market in the previous calendar year (the calculation year).

## Input Type
Radio buttons (single select)

## Options
| Value | Label |
|-------|-------|
| `under-25t` | Less than 25 tonnes |
| `25t-to-50t` | 25 tonnes to less than 50 tonnes |
| `50t-plus` | 50 tonnes or more |

## Additional Information (Details Component)
**What packaging should I include?**

Include all packaging that you:
- Imported into the UK
- Supplied to the UK market under your own brand
- Packed or filled with goods
- Distributed as empty packaging
- Hired or loaned as reusable packaging
- Sold directly to end consumers

This should be the combined total from all your packaging activities.

## Session Data
Stores: `packaging-tonnage`

## Threshold Reference
- **Large producer**: 50 tonnes or more
- **Small producer**: 25 tonnes to less than 50 tonnes
- **Below threshold**: Less than 25 tonnes

## Routing Logic
- If large producer (turnover = "2m-plus" AND tonnage = "50t-plus") → `result-large-producer.html` (skips group questions)
- Otherwise → `corporate-group.html`

## Navigation
- **Back Link**: `annual-turnover.html`
- **Continue**: Submits to `/3r/check-registration/v2/packaging-tonnage-answer`

## Flow Position
**Step 7 of 9**
