# Result: Large Producer

## Page Title
You need to register as a large producer – GOV.UK

## Purpose
Informs users that their organisation needs to register as a large producer and explains their full obligations.

## URL
`/3r/check-if-my-business-needs-to-register-for-epr/v2/result-large-producer`

## Result Type
**Must register** - Large producer

## Panel Content
- **Title**: You need to register as a large producer
- **Body**: You have full reporting and recycling obligations

## Content

### Why You Need to Register
Based on your answers, your organisation meets the large producer threshold:
- Annual turnover of £2 million or more
- Total packaging handled of 50 tonnes or more
- Performs at least one obligated packaging activity

### Your Obligations as a Large Producer
As a large producer, you must:
- Create an account on the Report Packaging Data (RPD) service
- Report your organisation details
- Report your packaging data twice a year (January to June, July to December)
- Pay an annual registration fee
- Meet recycling obligations by purchasing PRNs or PERNs
- Pay the waste management fee when invoiced

### Warning Text
Large producers have more obligations than small producers, including data reporting and recycling requirements.

### Your Regulator (Dynamic)
Displays based on `uk-nation` selection with full contact details.

### Using a Compliance Scheme
You can use a compliance scheme to help you meet some of your obligations. A compliance scheme can:
- Report your packaging data
- Purchase PRNs and PERNs on your behalf
- Pay your registration fee

However, you must still create an RPD account yourself.

### What You Need to Do Next
- **Primary CTA**: Create an account and register (links to enrolment flow)
- Read the full guidance (external link)
- Start again

## Trigger Conditions
This result is shown when:
- Individual: turnover = "2m-plus" AND tonnage = "50t-plus" (skips corporate group questions)
- OR Group threshold = "meets-large"

## Navigation
- **Primary Button**: Links to `/3r/enrolment/registered-charity`
- **Start Again**: Links to `index.html`

## Flow Position
**Result page** (End of flow)
