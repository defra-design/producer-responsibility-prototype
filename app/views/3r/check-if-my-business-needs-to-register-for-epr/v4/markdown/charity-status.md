# Charity Status

## Page Title
Is your organisation a registered charity? – GOV.UK

## Purpose
Determines if the organisation is a registered charity, as charities are exempt from EPR obligations.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v3/charity-status`

## Question
**Is your organisation a registered charity?**

## Hint Text
This means a charity within the legal meaning of [section 1(1) of the Charities Act 2011](https://www.legislation.gov.uk/ukpga/2011/25/section/1) or [section 202 of the Corporation Tax Act 2010](https://www.legislation.gov.uk/ukpga/2010/4/section/202).

## Input Type
Radio buttons (single select)

## Options
| Value | Label |
|-------|-------|
| `yes` | Yes |
| `no` | No |

## Session Data
Stores: `charity-status`

## Routing Logic
- If `yes` → `result-charity.html`
- If `no` → `insolvency.html`

## Navigation
- **Back Link**: `packaging-activities.html`
- **Continue**: Submits to `/3r/check-registration/v3/charity-status-answer`

## Flow Position
**Step 4 of 9**
