# Corporate Group

## Page Title
Is your organisation part of a corporate group? – GOV.UK

## Purpose
Determines if the organisation is part of a corporate group with other packaging producers, as group membership can affect threshold calculations.

**Note:** This page is only shown if the user does not individually meet the large producer threshold (£2m+ turnover AND 50t+ packaging). Large producers skip directly to the result page.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v2/corporate-group`

## Question
**Is your organisation part of a corporate group where two or more members are also packaging producers?**

## Hint Text
A corporate group means a parent company and its subsidiaries.

## Input Type
Radio buttons (single select)

## Options
| Value | Label |
|-------|-------|
| `yes` | Yes |
| `no` | No |
| `not-sure` | I'm not sure |

## Additional Information (Details Component)
**Why does this matter?**

If your organisation is part of a corporate group, the thresholds for EPR registration may be calculated at the group level.

This means if the group collectively meets the packaging turnover and tonnage thresholds for EPR, all producer members within the group become required to register. They will be required to register regardless of their individual turnover or tonnage.

## Session Data
Stores: `corporate-group`

## Routing Logic
- If `yes` → `group-threshold.html`
- If `no` or `not-sure` → Result page based on individual thresholds:
  - If OMP → `result-online-marketplace.html`
  - If below threshold → `result-below-threshold.html`
  - If large producer → `result-large-producer.html`
  - Otherwise → `result-small-producer.html`

## Navigation
- **Back Link**: `packaging-tonnage.html`
- **Continue**: Submits to `/3r/check-registration/v2/corporate-group-answer`

## Flow Position
**Step 8 of 9**
