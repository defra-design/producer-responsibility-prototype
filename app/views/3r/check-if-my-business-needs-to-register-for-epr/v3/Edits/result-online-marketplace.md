# Result: Online Marketplace Operator

## Page Title
You need to register as an online marketplace operator – GOV.UK

## Purpose
Informs users that their organisation needs to register as an Online Marketplace Operator (OMP) and explains their specific obligations based on their producer size classification.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v2/result-online-marketplace`

## Result Type
**Must register** - Online Marketplace Operator (with producer size classification)

## Panel Content
- **Title**: You need to register as an online marketplace operator
- **Body**: You are classified as a **large/small producer** (dynamic based on thresholds) under EPR

## Producer Classification Logic
The page determines producer size based on:

| Classification | Turnover | Tonnage |
|----------------|----------|---------|
| Large producer | £2 million or more | 50 tonnes or more |
| Small producer | £1m to <£2m | 25t to <50t |

Group threshold can override individual classification:
- `group-threshold` = "meets-large" → Large producer
- `group-threshold` = "meets-small" → Small producer

## Content

### Why You Need to Register
You told us you operate an online marketplace that allows non-UK businesses to sell goods into the UK.

As an online marketplace operator (OMP), you have obligations under EPR for the packaging of goods sold by non-UK sellers through your platform.

### Your Producer Classification
Explains why the user is classified as large or small based on their turnover and tonnage answers.

### Your Obligations as an OMP

#### Large Producer OMP Obligations
- create an account on the [Report packaging data](https://www.gov.uk/guidance/report-packaging-data) (RPD) service
- report your organisation details
- report packaging data for goods sold by non-UK sellers on your platform twice a year
- pay an annual registration fee
- meet recycling obligations by buying recycling 'notes' (commonly called [PRNs or PERNs](https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do))
- pay the waste management fee when invoiced

**Warning**: Large producer OMPs have full data reporting and recycling obligations under EPR.

#### Small Producer OMP Obligations
- create an account on the [Report packaging data](https://www.gov.uk/guidance/report-packaging-data) (RPD) service
- report your organisation details
- report your packaging data once a year
- pay an annual registration fee

Unlike large producers, small producer OMPs do not need to buy packaging waste recycling notes (commonly called ‘PRNs’).

### Additional Note
As well as your obligations as an OMP, you may have obligations for your own packaging activities under EPR.

### What to do next
[Create an RPD account](https://www.gov.uk/guidance/report-packaging-data).

Read the full guidance on who is affected by [extended producer responsibility for packaging] (https://www.gov.uk/guidance/extended-producer-responsibility-for-packaging-who-is-affected-and-what-to-do) regulations.

### Your Regulator (Dynamic)
Displays based on `uk-nation` selection with full contact details.

## Session Data Used
- `annual-turnover` - to determine producer size
- `packaging-tonnage` - to determine producer size
- `group-threshold` - can override individual classification
- `uk-nation` - for regulator information

## Trigger Conditions
This result is shown when:
- `is-omp` = true (i.e., "online-marketplace" was selected in packaging activities)

## Navigation
- **Primary Button**: Links to `/3r/enrolment/registered-charity`
- **Start Again**: Links to `index.html`

## Flow Position
**Result page** (End of flow)
