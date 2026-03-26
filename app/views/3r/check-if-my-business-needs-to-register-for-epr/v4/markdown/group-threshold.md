# Group Threshold

## Page Title
Has your corporate group checked the aggregate thresholds? – GOV.UK

## Purpose
For organisations in corporate groups, determines the group's aggregate threshold status. Options shown are filtered based on the individual's turnover and tonnage answers.

**Note:** This page is only shown if the user is part of a corporate group AND does not individually meet the large producer threshold. Large producers skip directly to the result page from packaging-tonnage.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v3/group-threshold`

## Question
**Has your corporate group checked the combined turnover and total packaging supplied for all group members?**

## Input Type
Radio buttons (single select) - dynamically filtered

## Options (Conditionally Displayed)

### Always Shown
| Value | Label | Hint |
|-------|-------|------|
| `meets-large` | Yes – the group meets the large producer threshold | Combined turnover of £2 million or more **and** combined packaging of 50 tonnes or more |
| `not-checked` | No – we have not checked the group totals yet | |

### Shown Unless Individual Meets Large Threshold
| Value | Label | Hint |
|-------|-------|------|
| `meets-small` | Yes – the group meets the small producer threshold | Combined turnover of £1 million or more **and** combined packaging of 25 tonnes or more (but below large producer thresholds) |

### Shown Only If Individual Below Threshold
| Value | Label |
|-------|-------|
| `does-not-meet` | Yes – the group does not meet either threshold |

## Conditional Logic
Options are filtered based on individual turnover (`annual-turnover`) and tonnage (`packaging-tonnage`):

| Individual Status | Options Shown |
|-------------------|---------------|
| Large producer (£2m+ AND 50t+) | meets-large, not-checked |
| Small producer (£1m+ AND 25t+, not large) | meets-large, meets-small, not-checked |
| Below threshold | All options |

## Warning Text
If your group meets the threshold, all producer members within the group must register, even if they individually fall below the threshold.

## Session Data
Stores: `group-threshold`

## Routing Logic
- If `does-not-meet` → `result-below-threshold.html`
- If OMP → `result-online-marketplace.html`
- If `meets-large` → `result-large-producer.html`
- Otherwise → `result-small-producer.html`

## Navigation
- **Back Link**: `corporate-group.html`
- **Continue**: Submits to `/3r/check-registration/v3/group-threshold-answer`

## Flow Position
**Step 9 of 9** (Final question before results)
