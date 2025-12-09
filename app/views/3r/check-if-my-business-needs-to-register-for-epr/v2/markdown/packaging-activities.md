# Packaging Activities

## Page Title
What packaging activities does your organisation perform? – GOV.UK

## Purpose
Identifies which packaging activities (producer functions) the organisation performs. This determines whether they have obligations under EPR and identifies online marketplace operators.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v2/packaging-activities`

## Question
**What packaging activities does your organisation perform?**

## Hint Text
Select all that apply. These are also referred to as 'producer functions'.

## Input Type
Checkboxes (multiple select)

## Options
| Value | Label | Hint |
|-------|-------|------|
| `brand-owner` | Brand owner | You supply goods to the UK market under your own brand |
| `packer-filler` | Packer/filler | You pack or fill goods into packaging |
| `importer` | Importer | You import packaged products into the UK to sell, or you are the first UK owner |
| `distributor` | Distributor | You supply empty packaging to other businesses |
| `service-provider` | Service provider | You hire or loan out reusable packaging |
| `seller` | Seller | You sell empty or filled packaging directly to end consumers |
| `online-marketplace` | Online marketplace operator | You operate a website or app that allows non-UK businesses to sell their goods into the UK |
| *divider* | or | |
| `none` | None of these | (exclusive - clears other selections) |

## Session Data
- Stores: `packaging-activities` (array)
- Also sets: `is-omp` (boolean) - true if `online-marketplace` is selected

## Routing Logic
- If `none` selected or nothing selected → `result-no-activities.html`
- Otherwise → `charity-status.html`

## Navigation
- **Back Link**: `uk-established.html`
- **Continue**: Submits to `/3r/check-registration/v2/packaging-activities-answer`

## Flow Position
**Step 3 of 9**
