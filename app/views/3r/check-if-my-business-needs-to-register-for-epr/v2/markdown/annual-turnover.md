# Annual Turnover

## Page Title
What was your organisation's annual turnover? – GOV.UK

## Purpose
Collects the organisation's annual turnover to determine which producer threshold they meet.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v2/annual-turnover`

## Question
**What was your organisation's annual turnover?**

## Hint Text
This should be based on your most recent annual accounts before 7 April of the relevant year.

## Input Type
Radio buttons (single select)

## Options
| Value | Label |
|-------|-------|
| `under-1m` | Less than £1 million |
| `1m-to-2m` | £1 million to less than £2 million |
| `2m-plus` | £2 million or more |

## Additional Information (Details Component)
**What counts as turnover?**

Turnover is the total value of sales made by your organisation during the financial year.

This includes:
- Sales of goods and services
- Commissions received
- Tips and gratuities

It does not include VAT or money from selling business assets.

## Session Data
Stores: `annual-turnover`

## Threshold Reference
- **Large producer**: £2 million or more
- **Small producer**: £1 million to less than £2 million
- **Below threshold**: Less than £1 million

## Routing Logic
Always → `packaging-tonnage.html`

## Navigation
- **Back Link**: `insolvency.html`
- **Continue**: Submits to `/3r/check-registration/v2/annual-turnover-answer`

## Flow Position
**Step 6 of 9**
