# UK Established

## Page Title
Where is your organisation registered? – GOV.UK

## Purpose
Determines which UK nation the organisation is registered in, which affects which environmental regulator they will deal with. Also identifies organisations registered outside the UK who may not need to register.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v3/uk-established`

## Question
**Where is your organisation registered?**

## Hint Text
Select the UK nation where your organisation has its registered office or principal place of business. This determines which environmental regulator you will deal with.

## Input Type
Radio buttons (single select)

## Options
| Value | Label |
|-------|-------|
| `england` | England |
| `scotland` | Scotland |
| `wales` | Wales |
| `northern-ireland` | Northern Ireland |
| *divider* | or |
| `outside-uk` | Registered outside of UK |

## Session Data
Stores: `uk-nation`

## Routing Logic
- If `outside-uk` → `result-not-uk.html`
- Otherwise → `packaging-activities.html`

## Navigation
- **Back Link**: `index.html` (start page)
- **Continue**: Submits to `/3r/check-registration/v3/uk-established-answer`

## Flow Position
**Step 2 of 9**
