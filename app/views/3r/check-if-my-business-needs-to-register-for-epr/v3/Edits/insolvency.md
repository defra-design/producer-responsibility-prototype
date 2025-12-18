# Insolvency

## Page Title
Has your organisation ceased trading due to insolvency or incapacity? – GOV.UK

## Purpose
Identifies organisations that have ceased trading due to insolvency, as this may affect their EPR obligations.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v2/insolvency`

## Question
**Has your organisation ceased trading due to insolvency or incapacity during the relevant EPR registration year?**

## Hint Text
This includes administration, liquidation or the appointment of a receiver.

## Input Type
Radio buttons (single select)

## Options
| Value | Label |
|-------|-------|
| `yes` | Yes |
| `no` | No |

## Session Data
Stores: `insolvency`

## Routing Logic
- If `yes` → `result-insolvent.html`
- If `no` → `annual-turnover.html`

## Navigation
- **Back Link**: `charity-status.html`
- **Continue**: Submits to `/3r/check-registration/v2/insolvency-answer`

## Flow Position
**Step 5 of 9**
