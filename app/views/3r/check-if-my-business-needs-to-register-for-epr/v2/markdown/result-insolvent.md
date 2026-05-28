# Result: Insolvent

## Page Title
Your obligations may be affected – GOV.UK

## Purpose
Informs users that their EPR obligations may be affected by their organisation's insolvency status and advises them to contact their regulator.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v2/result-insolvent`

## Result Type
**Special case** - Insolvency

## Heading
Your EPR obligations may be affected by insolvency

## Content

### Explanation
You told us your organisation has ceased trading due to an insolvency event or incapacity.

This may affect your legal obligations under the EPR for packaging regulations.

### Warning Text
You should seek legal advice about your specific circumstances.

### What You Should Do
- Contact the environmental regulator for your nation
- Seek advice from your insolvency practitioner
- Review any existing registrations or obligations

### Your Regulator (Dynamic)
Displays based on `uk-nation` selection:

| Nation | Regulator | Phone | Email |
|--------|-----------|-------|-------|
| England | Environment Agency | 03708 506 506 | enquiries@environment-agency.gov.uk |
| Scotland | Scottish Environment Protection Agency (SEPA) | 03000 99 66 99 | registry@sepa.org.uk |
| Wales | Natural Resources Wales | 0300 065 3000 | enquiries@naturalresourceswales.gov.uk |
| Northern Ireland | Northern Ireland Environment Agency (NIEA) | 0300 200 7856 | nieainfo@daera-ni.gov.uk |

## Trigger Conditions
This result is shown when:
- `insolvency` = "yes"

## Navigation
- **Start Again**: Links to `index.html`

## Flow Position
**Result page** (End of flow)
