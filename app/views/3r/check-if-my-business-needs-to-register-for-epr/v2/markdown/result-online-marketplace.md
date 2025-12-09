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
- **Body**: You are classified as a **large/small producer** (dynamic based on thresholds)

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

As an Online Marketplace Operator (OMP), you have obligations under EPR for the packaging of goods sold by non-UK sellers through your platform.

### Your Producer Classification
Explains why the user is classified as large or small based on their turnover and tonnage answers.

### Your Obligations as an OMP

#### Large Producer OMP Obligations
- Create an account on the Report Packaging Data (RPD) service
- Report your organisation details
- Report packaging data for goods sold by non-UK sellers on your platform twice a year
- Pay an annual registration fee
- Meet recycling obligations by purchasing PRNs or PERNs
- Pay the waste management fee when invoiced

**Warning**: Large producer OMPs have full data reporting and recycling obligations.

#### Small Producer OMP Obligations
- Create an account on the Report Packaging Data (RPD) service
- Report your organisation details
- Pay an annual registration fee
- Pay the waste management fee when invoiced

**Note**: Small producer OMPs do not need to report detailed packaging data or buy PRNs/PERNs.

### Additional Note
Your obligations as an OMP are in addition to any obligations you may have for your own packaging activities.

### Your Regulator (Dynamic)
Displays based on `uk-nation` selection with full contact details.

### What You Need to Do Next
- **Primary CTA**: Create an account and register (links to enrolment flow)
- Read the full guidance for OMPs (external link)
- Start again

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
