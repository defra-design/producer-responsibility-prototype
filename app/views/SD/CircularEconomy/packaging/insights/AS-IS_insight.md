# Packaging EPR — AS-IS Insights
*DEFRA Discovery 2026 · raw session capture, organised by stage*

End-to-end view of the AS-IS packaging EPR service. Each stage is broken into sub-stages with a consistent five-block structure: **Description · Producer activity · Systems & tools · Data created / recalled · Backstage processing · Pain points**. Bullets and quotes preserved verbatim where useful; light cleanup of repetitions and typos.

**Provenance.** Sources:
- Workshop notes and stakeholder sessions, May–June 2026
- **Regulator Grey IT Mapping — Round 1 (Feb 2026)** — Fia Virtala, Equal Experts / Esynergy. 7 NIEA spreadsheets + 14 EA spreadsheets + 1 PowerBI report, covering Enrolment, Registration (Direct & Schemes), Packaging data, Fee calculations, Allocations, Audit & risk scoring.

---

## Cross-cutting finding — Regulator Grey IT in the pEPR space

Grey IT — the off-service spreadsheets and PowerBI reports built by regulator teams to bridge gaps in RPD — is so structural to the day-to-day running of the service that it warrants its own section before the per-stage detail. The eight findings below were established in the Feb 2026 mapping round and inform every backstage / regulator / systems / pain-point chip in the blueprint that carries the `Grey IT R1 · Feb 2026` badge.

### 1. Spreadsheets all hold copies of RPD (and finance) data — none reflect the live service
- NIEA source curated RPD data from the "Master spreadsheet" on SharePoint
- EA source raw RPD data from the "Raw data dump" on SharePoint (R-script pipeline)
- Both also copy across data from various RPD reporting outputs
- Risk: different teams work from different snapshots; *"Everyone is working on different copies of data. There's copies everywhere."* · *"If you ask one person a question, they will give you a different answer than the next so there is no single source of truth."*

### 2. Many spreadsheets have workflow and case management elements
RPD provides no native workflow or casework capability. Regulators have hand-built it into spreadsheets:
- **Assignee** — who owns a specific producer or piece of work
- **Free-text comments** — for case workers to detail progress / actions
- **Status** — so the case worker can see where a task sits and prioritise
- **Flag** — cases that need further action
- **Decisions / outcomes** — cases may move on to other teams when completed or be removed from the workflow
- *"There is no support for our casework on RPD. We have had to build our own spreadsheets for that."*

### 3. Spreadsheets create a centralised view of a producer manually
Regulators need a linear view of a producer's progress through the service — submissions / re-submissions completed, checks done, fees paid. RPD doesn't provide it. They build it in a spreadsheet with columns: Org Name · Organisation ID · Packaging data status · PRNs bought · CoC received? · CoC Approved? · Compliant.
- *"There is no single view of a producer on RPD. I need this, to be able to work efficiently on checks, compliance and producer support."*

### 4. Spreadsheets retain historical data — RPD removes it after 6 months
- Comparison between submission windows and years is critical in compliance work
- Many spreadsheets have tabs for previous events and submissions
- Need to compare what a producer submitted previous year for consistency and to flag deviances
- The raw-data role is partly to retain data beyond the 6-month RPD cut-off
- *"We rely on data dumps stored on Sharepoint to access historical data for our compliance work. It's not on RPD."*

### 5. Spreadsheets track re-submissions — RPD has no audit trail
- RPD re-submission overwrites the previous data set; no indication of what's changed
- Grey-IT "Resubmission Packaging Data Accuracy Check", "Packaging Data RESUBMISSIONS Calculator", "Scheme RESUBMISSION Fee Calculator" sheets keep the before/after audit trail
- *"RPD lack critical audit trails, data is overwritten, which undermines our compliance work."*

### 6. Payment data is critical for checks and compliance
- Finance data is a critical part of compliance — fee payments, refunds, status checks
- Payments are manually checked in finance spreadsheets; status is added to the tracking sheets
- RPD has no connection to FSS — the only system that logs BACS payments (the majority channel)
- *"I check BACS payments on a spreadsheet provided by finance. It can be difficult to sift through the list to link payments to individual producers, especially if reference data is missing."*
- "PR Refunds 2026" spreadsheet captures: Company · Fee Type · Date Refund Requested · Cheque/BACS · Receipt Number · Quarter · Refund Amount · Date Refund Issued · Comments

### 7. FAME (Companies House) data is integrated into spreadsheets for checks
- FAME data cross-checks producer details with Companies House
- Used for registration and re-submission checks (approved persons, company details)
- Checks are critical to ensure submissions are legal (linked to APs and verified companies)
- RPD does not integrate fully with the CH API — FAME data is downloaded from a third-party tool and imported manually
- *"I need FAME data to check compliance, but currently it's all done manually outside the RPD service."*

### 8. No 1-to-1 correlation between process and spreadsheet — modular mix-and-match
- Many processes involve multiple spreadsheets, depending on the task
- Data also accessed / copied from RPD direct, and from RPD PowerBI reports (sparingly — used to spot-check data that may be more up-to-date than the Master spreadsheet)
- Bespoke PowerBI reports also used by EA (advanced risk auditing, cross-data checks)
- *"We don't use all of these templates for every submission; we mix and match the ones we need."* · *"It's meant to be quite modular, so if a resubmission only involves the registration data or the packaging data, we will only use the relevant checkers."*

### Key differences: EA vs NIEA

| | **EA** | **NIEA** |
|---|---|---|
| **Compliance work** | Wider and more complex: audit & risk reports combining intelligence on individual producers; advanced packaging-data accuracy checks; cross-check / query org data with H1/H2 + RAM calculations and comparisons | More focused on individual producers: small regulator, case workers have "their own" producers; individual case-worker spreadsheets alongside shared sheets |
| **Data source** | "Raw data dump" on SharePoint — Master spreadsheet too curated; works with raw data via R-script pipeline | "Master spreadsheet" on SharePoint — curated extract; sufficient for current needs |
| **Scheme focus** | Dedicated scheme management; off-service calculation tools | Less focus on scheme management — NIEA currently has one scheme in NI |

---

## Stage 1 — Awareness

### 1.1 Find out about EPR

**Description**
Introduces producers and businesses to the Extended Producer Responsibility (EPR) framework. Explains how packaging producers are responsible for the environmental impact of their materials, what EPR aims to achieve, and how the system links to waste tracking and recycling reforms.

**Producer activity**
Producer hears about EPR from their compliance scheme, industry news, or trade events. They read about it in market updates or via business networks. They find EPR information on GOV.UK, through trade associations, regulators, or supply chain partners. Campaigns and sector newsletters point them to official guidance.

**Systems & tools**
- GOV.UK guidance pages
- DEFRA / regulator websites
- Trade association portals and newsletters
- Campaign tools and analytics platforms

**Backstage**
- DEFRA and regulators run awareness campaigns
- Industry bodies, brokers, and traders share guidance with members
- DEFRA comms and policy teams coordinate messaging

**Pain points**
- Misunderstanding of LP/SP thresholds, reporting responsibilities, and exemption criteria *[Producer]*
- Unclear how to complete tasks *[Producer]*
- Updates drop just before deadlines; we scramble every time *[Producer]*
- Helpdesk requests for clearer, more accessible guidance and support *[EPR service]*
- High helpdesk demand with seasonal spikes *[EPR service]*
- Perceived unfairness of EPR scheme for SMEs and sustainable businesses *[Producer]*
- Help split between gov.uk and portal *[Producer]*
- Over-reliance on Helpdesk *[Producer]*

### 1.2 Check if I need to register

**Description**
A business identifies it meets the EPR thresholds and must register.

**Producer activity**
Producer wants to know if their business is obligated under EPR rules. They read GOV.UK guidance or speak to their compliance scheme for advice. They may use online eligibility checkers or calculators to confirm thresholds.

**Systems & tools**
- GOV.UK eligibility guidance
- EPR service landing page ("Check if you need to register")
- Compliance scheme portals and advice tools
- Internal policy databases used by DEFRA and regulators

**Backstage**
- DEFRA and regulators maintain eligibility guidance and thresholds
- Compliance schemes interpret the rules and help members assess their status
- GOV.UK content designers update guidance in line with policy changes

**Front-stage interactions**
Producer visits GOV.UK to read eligibility criteria and examples. Compliance schemes and trade associations provide summaries and links to official guidance. Some schemes offer support tools or helpdesk advice.

**Pain points**
- High helpdesk demand with seasonal spikes *[EPR service]*
- Helpdesk requests for clearer, more accessible guidance and support *[EPR service]*
- Perceived unfairness of EPR scheme for SMEs and sustainable businesses *[EPR service]*

---

## Stage 2 — Account creation

### 2.1 Create account

**Description**
Producers enrol in the system.

**Producer activity**
Producer creates an account on the EPR digital service. They enter organisation details such as name, company number, and contact information. They add a main contact and make a declaration confirming accuracy. They choose whether to register directly or through a compliance scheme.

**Front-stage interactions**
EPR Service provides an enrolment journey. Producer enters business information, uploads supporting details, and confirms identity. Compliance schemes may support or complete registration on the producer's behalf.

**Systems & tools**
- EPR digital service platform
- Companies House API
- Helpdesk and support ticketing tools

**Data created / recalled**
- **Producer registration record** — *Source:* Producer input (company details, contact info, hierarchy role). *Platform:* EPR digital service. *Shared with:* EPR database, regulators (EA, NRW, SEPA, NIEA).
- **Business identifiers (Companies House, VAT)** — *Source:* Companies House API / HMRC VAT database. *Platform:* EPR service integrations. *Shared with:* EPR service (validation), regulators (for oversight).
- **Producer ID** — *Source:* Generated by EPR system. *Platform:* EPR database. *Shared with:* Producer (account dashboard), regulators.

**Backstage**
- Account access is managed through a bespoke authentication system, moving towards the Defra Customer Identity Management (IDM) solution
- A registration record is created and shared with the relevant regulators
- Regulators (EA, SEPA, NRW, NIEA) review and approve enrolments
- Companies House and HMRC provide identifiers and data checks

**Pain points**
- System downtime and maintenance causing access issues *[EPR service]*
- Does not sit on a recognisable GOV domain *[EPR service]*
- Login failures *[EPR service]*
- Returning visitors treated as first time service users *[EPR service]*
- For lookup, company name has to be an exact match for Companies House *[EPR service]*

### 2.2 Team management

**Description**
Producers manage their team.

**Producer activity**
Producer manages who can access their EPR account. They add or remove team members, set permissions, and assign roles (e.g. admin, data submitter, finance contact). Different people or departments can contribute to data submissions, payments, and reporting under controlled access.

**Front-stage interactions**
Producer uses the EPR service account settings to manage users and roles. Notifications confirm when team members are added or updated. Compliance schemes may request access to support submissions.

**Systems & tools**
- EPR Digital Service (Account management module)
- Bespoke authentication / Defra Customer IDM
- Regulator systems (EA, SEPA, NRW, NIEA)
- Notification and audit logging tools

**Data created / recalled**
- User details (name, email, role, permissions)
- Organisation ID and EPR registration reference
- Audit logs of account access and updates

**Backstage**
- User access and roles are managed by a bespoke authentication system, moving towards the Defra Customer IDM platform
- The EPR service handles account-level permissions and updates
- Regulators can view user activity linked to registration records

---

## Stage 3 — Registration *(now includes POM submission — they happen at the same time)*

The producer completes their registration for the compliance year, pays registration fees, and submits the same packaging data that the obligation calculations will use. **Registration and packaging-data submission are a single end-to-end act in reality, even though the service models them as separate steps.**

### 3.1 Gather registration info

**Description**
Producer collates organisation, packaging activity and material data for the compliance year ahead of upload.

**Producer activity**
Producer gathers registration information for the compliance year. They export data from internal systems and prepare up to three CSV files — organisation details, packaging activities, and materials data.

### 3.2 Upload registration / packaging data (CSV)

**Description**
Producer uploads the prepared CSVs to the EPR digital service. The same upload covers both the registration record and the packaging-data submission for the compliance year.

**Producer activity**
Producer uploads the files via the EPR digital service and reviews any validation errors. If needed, they contact the helpdesk for support.

**Front-stage interactions**
- Producer reads GOV.UK guidance and file specification instructions before uploading
- CSVs are uploaded through the EPR digital service, which performs automatic validation checks
- Helpdesk support is available through chat or ticketing

**Systems & tools**
- EPR Digital Service (Registration module) — central transactional system
- Antivirus scanning system
- Helpdesk platform (e.g. Zendesk)
- Companies House API — for data verification
- Defra Policy Rules Engine — applies registration and fee logic
- PackUK Data Warehouse — stores validated registration data

### 3.3 Pay registration fee

**Producer activity**
Producer pays the registration fee through GOV.UK Pay (EA) or Stripe (devolved regulators).

**Systems & tools**
- GOV.UK Pay / Stripe — payment processing

### 3.4 Submit registration

**Producer activity**
Once valid, they submit their registration. After payment, they receive confirmation.

**Backstage**
- Uploaded CSVs pass through antivirus checks before processing
- Helpdesk systems log and track support queries
- Regulators (EA, SEPA, NRW, NIEA) review submitted data and payment confirmation
- Regulators cross-check company and packaging information against Companies House and previous submissions
- Notification services (email/SMS) send approval or correction messages to producers
- Approved producers are added to the public register
- PackUK is notified to begin obligation calculation setup and sync registration data with compliance and finance modules

### 3.5 Wait for approval and appear on public register

**Producer activity**
Producer can log back in to check their registration status (e.g. Registered or Action required).

**Front-stage interactions**
- Payment screens handle the registration fee via GOV.UK Pay (EA) or Stripe (devolved regulators)
- EPR service shows submission confirmation and displays the current registration status

### 3.6 Organisational mid-year changes (MYCs)

**Description**
Producer adjusts organisation details, group membership, or compliance scheme status after the initial registration.

### Data created (Stage 3 — full set)
- Producer registration record — captures details of a new or returning registration
- Producer ID — generated for new registrants by the EPR digital service database
- Compliance year record — links data and payments to a specific reporting year
- Uploaded CSV data — includes organisation details, packaging activities, and materials
- Payment transaction record — stored following fee payment via GOV.UK Pay or Stripe
- Submission confirmation and receipt — generated once the submission is accepted
- Audit log — records all submission events and user actions
- Error and validation log — created automatically if CSVs fail validation or require correction
- Registration outcome record — notes whether the registration was approved or rejected
- Regulator approval timestamp — added once the regulator signs off
- Notification message — approval or correction request sent to producer
- Updated producer status — shown as Registered or Action required in the EPR dashboard

### Data recalled (Stage 3 — full set)
- Organisation and user account details — from the EPR service account database
- Company information — pulled from Companies House API for verification
- Packaging activity reference data — materials, categories, and definitions from the Defra policy rules engine
- Previous registration data — if the producer is returning
- Policy thresholds and obligation rules — retrieved from Defra's policy engine
- Contact details — for the authorised person responsible for the registration
- Helpdesk case reference — if the producer has logged a support ticket

### Other systems involved (Stage 3)
- Data Lake & Power BI — for analytics and reporting
- Regulator portals — used by EA, SEPA, NRW, NIEA
- Public Register of Registered Producers — viewable online

### Pain points (Stage 3)

- **CSO trust gap on calculations** — *"CSOs (compliance scheme operators) say they don't trust the calculations done by RPD, including registration fees, packaging-related disposal fees and recycling obligations, and even recalculations due to changes / resubmissions. Some don't even look at the RPD total, and send Regulator payment for their calculations. Also need to see more granular breakdowns of calculations, to best compare and spot errors — and ask payment from their individual members. NPWD used to give them this granularity, now RPD doesn't…"*
- Confusion over early registration for future years (e.g., 2026 before 2025 ends) *[EPR service]*
- Data manually entered on CSV is cumbersome and error-prone (up to 3 files depending on org structure) *[EPR service]*
- Slow or absent responses from EA/Defra *[Regulators]*
- Confusion over templates and what data needs to be added *[EPR service]*
- Holding emails without resolution and lack of proactive updates *[EPR service]*
- Why can't we input data online? CSVs feel archaic *[EPR service]*
- Error messages don't explain what's wrong *[EPR service]*
- Horizontal templates unreadable *[EPR service]*
- Code 89/99 errors, formatting mismatches, missing headers, blank rows *[EPR service]*
- Long delay for CSV upload — browser time-outs *[EPR service]*
- Error reports cite only cell refs *[EPR service]*
- Error messages during data upload that don't match actual spreadsheet issues *[EPR service]*
- Inability to pay registration fees via credit card *[EPR service]*
- Late fee disputes *[EPR service]*
- Payment links redirect to sandbox/test environments *[EPR service]* — *Assume this been fixed? [Regulators]*

---

## Stage 4 — Packaging reporting *(ongoing reporting after initial registration)*

### 4.1 Collect and prepare packaging data

**Description**
Producer collects and prepares packaging data for the reporting year (submitted twice — H1 and H2). They research requirements and collate packaging data, including material types, weights, and destinations.

### 4.2 Upload and validate data (CSV)

**Producer activity**
They upload a CSV file through the EPR digital service, review validation results, and resubmit if errors are flagged.

### 4.3 Submit for approval

**Producer activity**
Once accepted, they receive confirmation from their regulator or compliance scheme.

### 4.4 Respond to feedback or resubmission requests

**Producer activity**
If required, they pay any associated submission fees and finalise the report.

### 4.5 Data-driven mid-year changes (MYC)

**Description**
Allows producers or compliance schemes to update key registration or packaging details after the initial submission. Ensures fees and obligations remain accurate throughout the compliance year.

**Producer activity**
- Identifies need to make a change (e.g. turnover, packaging type, tonnage, company details)
- Logs into the EPR Digital Service to start a Mid-Year Change request
- Selects the type of change: business details, packaging data, or compliance scheme membership
- Uploads revised data or supporting evidence (CSV files or documentation)
- Reviews draft summary and confirms submission
- Receives confirmation that the change request has been received
- Responds to any regulator or PackUK follow-up queries
- Receives updated confirmation of obligations or fees once the MYC is processed
- Retains confirmation record for audit or future reporting

**Front-stage (visible interactions)**
- EPR Digital Service — provides MYC start page, form, and submission summary
- Notification Service — sends acknowledgement, progress updates, and confirmation when changes are approved
- Compliance Scheme Portal — allows members to notify scheme administrators and upload revised data
- Helpdesk / Support — assists users with eligibility questions or submission issues
- GOV.UK Guidance — explains what qualifies as a Mid-Year Change and applicable deadlines
- EPR Dashboard — displays MYC submission history and revised obligation totals once approved

### Systems & tools (Stage 4)
- **RPD (Report Packaging Data)** — user-facing portal for submitting and validating organisation or packaging updates
- **PackUK** — central system of record for registration, membership, and compliance data; orchestrates updates across services
- **PayCal** — calculation engine for obligations and disposal fees; recalculates when data changes
- **LAPS (Local Authority Payments Service)** — adjusts local authority funding models when producer fees are recalculated
- **Regulator Dashboards** — provides real-time oversight of mid-year changes, exceptions, and compliance history (EA, SEPA, NRW, NIEA)
- **GOV.UK Pay** — processes registration or resubmission fees linked to MYC events
- **Helpdesk / Support Tools** — frontline support for accessibility, errors, and producer assistance
- **Audit & Event Log System** — tracks every MYC submission, recalculation, and status change for transparency and traceability
- **EPR Digital Service** — primary platform for packaging data uploads (CSV)
- **Helpdesk / CRM system** (e.g. Zendesk) — supports submission queries and error resolution
- **Compliance Scheme Portal** — used by schemes to upload or manage member submissions
- **Regulator validation and QA tools** — check data quality, completeness, and duplication
- **PackUK backend** — stores accepted data for obligation modelling and fee setup
- **Notification service** (email/SMS) — sends acceptance or correction notices
- **Data Lake & Power BI** — store and visualise aggregated submission and compliance data
- **Defra Policy Rules Engine** — provides thresholds and material definitions
- **Public Register** — displays compliant producers and submission outcomes

### Data created (Stage 4)
- Packaging Data File (.csv) — uploaded by the producer; includes tonnage, material, and recyclability data
- Validation and error logs — generated automatically by the EPR service
- Submission timestamps and status flags — track progress (draft, submitted, accepted, rejected)
- User activity log — records uploads, corrections, and resubmissions
- Feedback record — stores regulator or system validation messages
- Audit log — full record of submission events and version history
- Organisation Details File (.csv) — updates registration information, group membership, or compliance scheme status (MYC)
- Joiner / Leaver Fields — *joiner_date, leaver_date, organisation_change_reason* — determine liability ownership and pro-rata rules
- RAM Rating — Recyclability classification (Red/Amber/Green) that informs modulated fee calculations
- Event Metadata — *event_id, change_type, timestamp, submitted_by* — auto-generated in RPD for audit tracking
- NoL (Notice of Liability) — output document from PayCal showing updated financial responsibility
- NoO (Notice of Obligation) — output document showing recalculated recycling obligations
- Payment Records — confirmation of registration or amendment fees paid through GOV.UK Pay
- Regulator Review Data — flags, status codes, and validation outcomes stored in PackUK for oversight

### Data recalled (Stage 4)
- Producer registration record — organisation name, ID, and compliance year
- Material category definitions and packaging taxonomy — from DEFRA reference data
- Previous submission data — used for pre-fill or comparison
- Compliance scheme membership — confirms submission route
- Helpdesk case references — if raised during validation issues
- DEFRA packaging taxonomy — defines valid materials and reporting structure
- Policy thresholds and data validation rules — ensure completeness and consistency
- Regulator validation parameters — used to check duplicate or missing entries

### Backstage (Stage 4)
- RPD validates structure, producer ID, and reporting window
- Flags submission as ObligationChange, LiabilityChange, or CombinedChange
- PackUK receives event payload via API and stores versioned record
- PackUK determines which entity holds liability for the full year (Reg 46 / Sch 9)
- Sends delta data to PayCal for recalculation
- PayCal recalculates: Disposal fees (LAPCAP); Recycling obligations; Modulated fee adjustments (from 2026)
- Re-issues updated Notice of Liability (NoL) or Notice of Obligation (NoO)
- PackUK syncs updates to regulator dashboards and public register
- Regulators audit anomalies or overlapping dates, issue compliance notices if required
- LAPS adjusts payment model forecasts based on new totals
- Helpdesk logs and resolves submission issues
- EPR service validates data against the Defra taxonomy
- Regulators (EA, SEPA, NRW, NIEA) download and review submitted CSVs
- Regulators validate accuracy, completeness, and cross-check data against prior evidence
- Accepted submissions trigger obligation and fee calculations within PayCal
- Rejected submissions generate feedback and may lead to enforcement notices
- PackUK initiates late fee processes for overdue submissions
- Compliance Scheme Portals act as intermediaries for members, syncing with regulator systems
- PackUK and Regulators use validation tools to check data quality and duplication

### Pain points (Stage 4)
- No alerts / reminders *[EPR service]*
- Unclear submission status *[EPR service]*
- No confirmation emails after submission *[EPR service]*
- Lack of audit trails *[EPR service]*
- Missing confirmation emails, unclear submission status, and lack of audit trails
- Delay in data coming through to regulators *[Regulators]*
- Late fee disputes
- Rejection results in resubmission of reg data and fee *[EPR service]*
- Master list of producers (CSV) managed by regulator *[Regulators]*
- No mandatory requirement for suppliers to provide packaging data — must chase details and conduct weighing exercises *[Producer]*
- Uncertainty around future cost increases and will it impact profitability *[Producer]*
- Download individual CSV files *[Regulators]*

---

## Stage 5 — Recycling obligation

### 5.1 Reprocessors / exporters issue PRN/PERN evidence

### 5.2 Producers (or schemes) acquire evidence to meet recycling targets

### 5.3 Producers confirm evidence covers material targets

### 5.4 Regulators verify evidence and issue Certificates / Statements of Compliance

### 5.5 Respond to audit requests if required

**Description (Stage 5 overall)**
Producers meet their recycling obligations by purchasing PRN/PERN evidence through accredited marketplaces or compliance schemes. NPWD validates each transaction and links it to producer accounts. Regulators audit and issue Certificates of Compliance, while PackUK compiles verified national data for DEFRA and local-authority funding systems.

**Producer experience**
- Reviews annual recycling obligations and material targets (from submitted packaging data)
- Accesses marketplace or scheme portal to browse PRN/PERN availability (t2e, Clarity, Valpak, Ecosurety)
- Accepts or rejects PRN/PERN evidence and purchases required tonnage
- Confirms obligations met once NPWD shows sufficient allocations (process open 1 Jan – 31 Jan)
- Responds to audit requests and supplies supporting documents if needed
- Receives confirmation and Certificate / Statement of Compliance once verified
- Retains records, PRN receipts, and certificates for future audits

**Front-stage (visible interactions)**
- GOV.UK — guidance on targets, evidence rules, and deadlines
- Marketplaces — view/buy PRN/PERNs from accredited Re/Ex
- Re/Ex — issue PRN/PERN evidence and publish availability/prices
- NPWD dashboard — shows evidence allocations and remaining obligations
- Compliance scheme portals — reconcile member evidence and show progress
- Notification service — acceptance, rejection, reminders
- Helpdesk — support for evidence, payments, audits

**Systems & tools**
- **NPWD** — PRN/PERN issuance, validation, allocation, audit data
- **EPR Digital Service** — shows obligation status and compliance notifications
- **Marketplaces** — t2e, Clarity, Valpak
- **Compliance Scheme Portal** — evidence tracking for scheme members
- **Regulator Portals** — evidence review, compliance certification
- **PackUK Data Warehouse** — national recycling dataset
- **Notification Service** — email/SMS confirmations
- **Helpdesk CRM** — query resolution
- **PayCal** — confirms admin/recycling obligations using final evidence totals

**Data created**
- PRN/PERN certificates (material, tonnage, evidence ID, issuer/buyer/date)
- Evidence allocation and reconciliation records
- Compliance summary + audit findings
- Statements/Certificates of Compliance
- Correction logs, verification notes, transaction receipts

**Data recalled**
- Producer ID + obligation totals
- Accredited Re/Ex facility data
- Historic evidence and audit trails
- Compliance register entries

**Backstage**
- Regulators preload obligation data from NPWD/EPR; maintain Re/Ex accreditation registry; validate PRN/PERN transactions; cross-check evidence; trigger audits; approve compliance; update registers; issue enforcement notices
- Re/Ex Manager approves new or renewed reprocessor/exporter accreditations
- Re/Ex facilities issue PRN/PERNs, keep facility data updated, and respond to audits
- NPWD validates certificates, links evidence to Producer ID, syncs accredited sellers, reconciles evidence against obligations, flags anomalies, and sends verified data to PackUK
- PackUK aggregates national totals, updates recycling metrics, sends data to DEFRA/LAPS, and archives national datasets
- Regulators & PackUK monitor suspicious activity and oversee cross-system integrations

**Pain points**
- No official calculator helping to forecast costs — have had to create their own Excel sheet calculations *[Producer]*
- Unclear guidance on RAM (Recyclability Assessment Methodology) *[EPR service]*
- Must raise an internal invoice to pay the costs, as they can only be paid by BACS or cheque *[Producer]*
- Unclear breakdowns *[EPR service]*
- Modulated fees are additional changes they have to accommodate — needs process and financial change management *[Producer]*

---

## Stage 6 — Financial obligation *(PackUK / PayCal flow)*

### 6.1 PackUK sends verified data to PayCal

### 6.2 PayCal calculates producer obligations using DEFRA modulated fee tables

### 6.3 PayCal generates Notice of Liability (NoL)

### 6.4 Producer reviews and pays scheme fees

### 6.5 PackUK reconciles and transfers funds to LAPS/FSS

**Description (Stage 6 overall)**
Producer reviews charges, pays calculated EPR fees, and receives confirmation. Calculates and confirms financial obligations under EPR, using submitted data and modulated fee tables. Processed through PayCal and GOV.UK Pay, with funds distributed via FSS and LAPS.

**Producer experience**
- Receives Notice of Liability (NoL) via dashboard and reviews calculated fees
- Queries or disputes invoice values if needed (via helpdesk or compliance scheme)
- Pays invoice securely via GOV.UK Pay or scheme portal
- Downloads payment confirmation or receipt for records
- Views payment status updates in the EPR Digital Service dashboard

**Front-stage (visible interactions)**
- EPR Digital Service — displays invoice, payment status, and NoL details
- Notification Service — sends invoice alerts, payment reminders, and confirmations
- Compliance Scheme Portal — provides members with invoice access, payment options, and reconciliation support
- GOV.UK Pay — secure payment gateway for direct transactions
- Helpdesk / Support — handles queries, disputes, and technical issues (via ServiceNow or Zendesk)

**Systems & tools**
- **EPR Digital Service** — producer dashboard showing invoices and payment progress
- **PayCal** — calculation engine applying DEFRA modulated fee tables
- **PackUK Platform** — generates NoL, aggregates, and reconciles national payment data
- **GOV.UK Pay** — primary payment gateway (Stripe for EA transactions)
- **Compliance Scheme Portal** — manages group invoices, payment submissions, and member reconciliation
- **FSS / LAPS** — issue invoices, distribute grants, and record payments
- **Regulator Portals** — display payment summaries, compliance status, and enforcement actions
- **Helpdesk Systems** — handle support and disputes (e.g. ServiceNow, Zendesk)
- **PackUK Data Warehouse** — stores verified payment and funding data for DEFRA and LA reporting

**Data recalled**
- Producer registration and packaging data
- Previous year's recycling obligations (from NPWD / EPR)
- Modulated fee tables and thresholds (from DEFRA)
- Historical payment and compliance records (from PackUK)
- NoL record, payment ID, allocation model

**Data created**
- Calculated annual obligations (admin + disposal fees)
- Notice of Liability (NoL)
- Invoice and payment notification records
- Transaction reference and payment receipt
- Reconciliation and audit logs
- Local Authority allocation records
- Aggregated payment and funding data (PackUK / LAPS / DEFRA)
- *Shared with:* Producers · Compliance Schemes · PackUK · LAPS/FSS · Regulators · DEFRA Finance

**Backstage**
- PackUK / PayCal apply DEFRA's modulated fee tables to calculate obligations (admin + recycling fees)
- Pulls previous reporting-year packaging data from NPWD and EPR systems
- Generates official NoL records and sends to the EPR service for producer display
- Regulators (EA, SEPA, NRW, NIEA) review and audit calculation logic and payment summaries
- FSS / LAPS generate invoices and notifications, using PayCal outputs to define local authority funding allocations
- Compliance Schemes aggregate and remit payments for members, maintaining audit trails
- GOV.UK Pay processes transactions and returns confirmation or failure responses
- PackUK reconciles payments, collects totals, and adds verified funds to the grant pool
- LAPS/FSS distribute recycling-related funds to local authorities
- DEFRA Finance reconciles national payment records and confirms fund transfers
- Regulators monitor payment compliance and issue enforcement notices for non-payment
- PackUK and LAPS/FSS feed aggregated performance and payment data into national reporting dashboards

**Pain points**
- Admin and disposal fee (Notice of Liability — NoL) based on last reporting period *[EPR service]*
- Are conscious of the quality of the PRNs they buy as they wish to demonstrate sustainability to customers. But it's hard to find out about the "fate" of their packaging *[Producer]*
- Producer's recycling obligations / notes are for the current year *[EPR service]*
- Unclear guidance on RAM (Recyclability Assessment Methodology)
- NPWD being phased out in 2026 — transitioning to RPD long term *[EPR service]*
- Current design misalignment between RPD and FSS *[EPR service]*
- Bottleneck towards deadline. COC want to automate to make it easier for regulators to handle *[Regulators]*

---

## Stage 7 — Local Authority workflow

Sub-stages identified in the session — content yet to be fully captured:

- **7.1 LA enrolment**
- **7.2 LA report waste disposal costs**
- **7.3 Scheme checks LA data**
- **7.4 LA cost / calculation**
- **7.5 Grant letter sent and payment made**
- **7.6 FSS tracks spend and performance**
- **7.7 DEFRA monitors and reports national outcomes**

---

## Cross-cutting

### Compliance Scheme Registration

**Description**
Compliance schemes apply for approval from regulators so they can operate and manage producer registrations. Once approved, they onboard producers into the EPR system.

**Producer / scheme activity**
Compliance scheme applies for approval offline from regulators to operate under EPR. They provide company details, governance information, and evidence of operational capacity. The application is submitted through the EPR digital service for review and approval. Once approved, the scheme onboards producer members, manages data submissions and payments, and maintains member records.

**Front-stage (visible interactions)**
- GOV.UK provides entry points and guidance on applying as a compliance scheme
- EPR Digital Service handles account creation, application submission, and producer–scheme linking
- Compliance Scheme Portal (or integrated module) is used to manage member producers, submissions, and payments
- Notification service sends email confirmations and status updates during the application process

**Systems & tools**
- GOV.UK — application guidance and entry point
- EPR Digital Service — handles applications and scheme–producer linking
- Regulator portals — used by EA, SEPA, NRW, NIEA for validation and approval
- PackUK Data Systems — store approved scheme data and financial configuration
- NPWD (legacy) — referenced for existing producer or recycler records
- Notification service (email/SMS) — delivers status updates and approvals

**Data created**
- Compliance scheme application record — submitted through the EPR service
- Regulator approval record — outcome of the application
- Producer–scheme association record — links producers to their chosen scheme
- Organisation and user permissions — defines roles within the scheme's account
- Audit log of registration activity — records all application and approval events

**Data recalled**
- Company data — from Companies House and NPWD (legacy)
- Existing user and organisation data — from GOV.UK accounts
- Policy thresholds and obligation rules — from DEFRA policy engine
- Accreditation status — from regulator systems
- Team member contact details — for account and application correspondence
- Packaging activity categories — from EPR guidance to ensure correct scope

**Backstage**
- Regulators (EA, SEPA, NRW, NIEA) validate applications, checking company details, capacity, and governance structures
- Approved scheme data is integrated into PackUK and linked to EPR core systems
- Companies House and waste activity data are cross-checked for verification
- PackUK configures obligation and fee calculations for producers under each scheme
- Regulators maintain a public register of approved schemes and monitor onboarding activity
- PackUK ensures interoperability between EPR, financial systems, and NPWD (where legacy data is relevant)

### Other cross-cutting items
- **LA registration**
- **Re/Ex registration**
- **Mid-year changes (MYC), accessibility support, and user feedback loops**
- **Audits, enforcement, data sharing (PackUK, DEFRA, regulators)**

---

## Master sub-stage list (from session)

For reference — preserved as captured:

| Stage 1 — Awareness | Stage 2 — Account | Stage 3 — Registration | Stage 4 — Reporting | Stage 5 — Recycling | Stage 6 — Financial | Stage 7 — LA |
|---|---|---|---|---|---|---|
| 1.1 Find out about EPR | 2.1 Create account | 3.1 Gather registration info | 4.1 Collect and prepare packaging data | 5.1 Re/Ex issue PRN/PERN | 6.1 PackUK sends verified data to PayCal | 7.1 LA enrolment |
| 1.2 Check if I need to register | 2.2 Join compliance scheme | 3.2 Upload registration data (CSV) | 4.2 Upload and validate data (CSV) | 5.2 Producers/schemes acquire evidence | 6.2 PayCal calculates obligations | 7.2 LA report waste disposal costs |
| | 2.3 Team management | 3.3 Pay registration fee | 4.3 Submit for approval | 5.3 Confirm evidence covers targets | 6.3 PayCal generates NoL | 7.3 Scheme checks LA data |
| | | 3.4 Submit registration | 4.4 Respond to feedback / resubmission | 5.4 Regulators verify; issue Certificate/SoC | 6.4 Producer reviews and pays scheme fees | 7.4 LA cost / calculation |
| | | 3.5 Wait for approval; public register | 4.5 Data-driven MYC | 5.5 Respond to audit requests | 6.5 PackUK reconciles; funds → LAPS/FSS | 7.5 Grant letter; payment made |
| | | 3.6 Organisational MYCs | | | | 7.6 FSS tracks spend and performance |
| | | | | | | 7.7 DEFRA monitors national outcomes |

**Plus cross-cutting:** Compliance Scheme Registration · LA Registration · Re/Ex Registration · MYC / accessibility / feedback loops · Audits & enforcement & data sharing
