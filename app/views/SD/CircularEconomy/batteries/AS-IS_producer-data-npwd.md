# Batteries EPR — AS-IS Data Model (NPWD)

**Regulatory basis:** Waste Batteries and Accumulators Regulations 2009 (as amended)
**System:** National Packaging Waste Database (NPWD)
**Status:** AS-IS — reflects what is currently captured, not what is needed for EU 2023/1542 compliance
**Last updated:** April 2026 · DEFRA Discovery Phase

---

## Context

Battery producers in Great Britain submit placed-on-market (POM) data either directly via NPWD or through a Battery Compliance Scheme (BCS). The data model is input-focused: it captures what producers put on the market, not what is collected or recycled. Collection, recycling evidence, and operator data are managed by BCS, ABTOs, and ABEs — largely outside the producer-facing data model.

NPWD was originally built for packaging waste and adapted for batteries. The data model reflects that inheritance: it is lower-dimensional than packaging EPR and lacks some fields that would be expected in a purpose-built batteries system.

---

## Entities

### Domain: Producer Identity

#### PRODUCER
The registered battery producer. One producer may have multiple registrations (one per year) and multiple POM submissions.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| producer_id | string | PK | Internal NPWD identifier |
| producer_name | string | | Legal entity name |
| registered_address | string | | Companies House registered address |
| service_address | string | | Address for service of notices |
| contact_name | string | | Primary contact |
| contact_email | string | | |
| contact_phone | string | | |
| producer_type | string | | e.g. large / small / auto / industrial |
| regulator_jurisdiction | string | | EA / OPSS / SEPA / NRW / NIEA |
| bprn | string | | Battery Producer Registration Number |

#### APPROVED_PERSON
The individual authorised to sign off submissions on behalf of a producer. Delegation is handled outside NPWD via a paper/email form.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| approved_person_id | string | PK | |
| producer_id | string | FK → PRODUCER | |
| name | string | | |
| role | string | | |
| delegated_flag | boolean | | Whether acting under delegated authority |
| delegation_status | string | | e.g. active / revoked |

#### BRAND
Brand names under which the producer places batteries on the market. A producer may supply under multiple brands.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| brand_id | string | PK | |
| producer_id | string | FK → PRODUCER | |
| brand_name | string | | |

---

### Domain: Compliance Registration

#### BCS (Battery Compliance Scheme)
The compliance scheme a large portable battery producer is a member of. BCS registers and submits on behalf of its members.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| scheme_id | string | PK | |
| scheme_name | string | | |
| regulator_jurisdiction | string | | |

#### PRODUCER_REGISTRATION
Annual registration record. Small producers register on a rolling basis; large producers and auto/industrial register annually. BCS registers on behalf of large portable producers.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| registration_id | string | PK | |
| producer_id | string | FK → PRODUCER | |
| scheme_id | string | FK → BCS | Null for direct registrants |
| reporting_year | string | | Calendar year |
| compliance_route | string | | bcs / direct-small / direct-auto-industrial |
| registration_status | string | | e.g. active / pending / revoked |
| registration_effective_date | date | | |
| submission_date | date | | |

---

### Domain: POM Submissions

#### POM_SUBMISSION
The annual placed-on-market submission. Large portable producers submit via BCS; small producers and auto/industrial submit directly.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| pom_submission_id | string | PK | |
| producer_id | string | FK → PRODUCER | |
| scheme_id | string | FK → BCS | Null for direct submissions |
| reporting_year | string | | |
| submission_date | date | | |
| submission_status | string | | e.g. submitted / approved / rejected |
| last_updated_date | date | | |

#### POM_LINE_ITEM
One row per battery category and chemistry combination within a submission.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| pom_line_item_id | string | PK | |
| pom_submission_id | string | FK → POM_SUBMISSION | |
| category_id | string | FK → BATTERY_CATEGORY | |
| chemistry_id | string | FK → BATTERY_CHEMISTRY | |
| tonnage | float | | Tonnes placed on market |
| brand_id | string | FK → BRAND | |

#### EMBEDDED_BATTERY_DECLARATION
Where batteries are supplied within electrical and electronic equipment (EEE). Supports alignment with WEEE Regulations.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| embedded_decl_id | string | PK | |
| pom_submission_id | string | FK → POM_SUBMISSION | |
| eee_category | string | | EEE product category |
| eee_weight_excluding_batteries | float | | kg |
| battery_weight_within_eee | float | | kg |
| chemistry_id | string | FK → BATTERY_CHEMISTRY | |
| category_id | string | FK → BATTERY_CATEGORY | |

---

### Domain: Reference / Lookup

#### BATTERY_CATEGORY
Lookup table for battery categories under the 2009 Regs. Currently three values: portable, automotive, industrial.

**Gap:** EU Regulation 2023/1542 expands this to five categories — portable, SLI (starter/lighting/ignition), LMT (light means of transport), EV (traction), industrial. The automotive category maps approximately to SLI but not precisely.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| category_id | string | PK | |
| category_name | string | | portable / automotive / industrial |

#### BATTERY_CHEMISTRY
Lookup table for electrochemical types (e.g. lithium-ion, lead-acid, nickel-cadmium, nickel-metal-hydride, alkaline-manganese, other).

| Field | Type | Constraint | Notes |
|---|---|---|---|
| chemistry_id | string | PK | |
| chemistry_name | string | | |
| other_description | string | | Free text where chemistry = other |

---

### Domain: Export Tracking

#### EXPORT_TRACKING
Records portable batteries exported after being placed on the UK market. Used for policy insight; not directly tied to compliance obligations in the current regime.

| Field | Type | Constraint | Notes |
|---|---|---|---|
| export_tracking_id | string | PK | |
| producer_id | string | FK → PRODUCER | |
| reporting_year | string | | |
| chemistry_id | string | FK → BATTERY_CHEMISTRY | |
| exported_battery_weight | float | | Tonnes |

---

## Relationships

| From | Cardinality | To | Relationship |
|---|---|---|---|
| PRODUCER | 1 → 0..n | PRODUCER_REGISTRATION | has |
| PRODUCER | 1 → 0..n | POM_SUBMISSION | makes |
| PRODUCER | 1 → 0..n | BRAND | owns |
| PRODUCER | 1 → 0..1 | APPROVED_PERSON | declares through |
| PRODUCER | 1 → 0..n | EXPORT_TRACKING | records |
| BCS | 1 → 0..n | PRODUCER_REGISTRATION | supports |
| BCS | 1 → 0..n | POM_SUBMISSION | submits for |
| POM_SUBMISSION | 1 → 1..n | POM_LINE_ITEM | contains |
| POM_SUBMISSION | 1 → 0..n | EMBEDDED_BATTERY_DECLARATION | includes |
| BATTERY_CATEGORY | 1 → 0..n | POM_LINE_ITEM | classifies |
| BATTERY_CATEGORY | 1 → 0..n | EMBEDDED_BATTERY_DECLARATION | classifies |
| BATTERY_CHEMISTRY | 1 → 0..n | POM_LINE_ITEM | describes |
| BATTERY_CHEMISTRY | 1 → 0..n | EMBEDDED_BATTERY_DECLARATION | describes |
| BATTERY_CHEMISTRY | 1 → 0..n | EXPORT_TRACKING | describes |
| BRAND | 1 → 0..n | POM_LINE_ITEM | labels |

---

## What is NOT in this model

The following exist in the system or regulatory regime but are outside the producer-facing data model:

| Data | Where it lives | Notes |
|---|---|---|
| Collection volumes | BCS internal systems | Not submitted to NPWD by producers |
| Evidence notes (BCE) | NPWD — ABTO/ABE facing | Issued by ABTOs, managed by schemes |
| Recycling efficiency data | NPWD — ABTO facing | Self-reported by treatment operators |
| ABTO / ABE approval records | NPWD — regulator facing | Separate approval workflow |
| BCS compliance submissions | NPWD — scheme facing | Scheme submits evidence pack to EA |
| Financial data (fees) | BCS internal / WorldPay | Not in NPWD data model |
| Enforcement records | EA case management | Separate system (SmartView plugin) |
| Devolved nation data | Bilateral sharing (email) | No direct NPWD segmentation by nation |

---

## AS-IS model characteristics

- **Input-focused** — centred on POM data, not outcomes
- **Aggregated** — reported at category and chemistry level, not product or batch level
- **Retrospective** — based on previous calendar year; no in-year reporting
- **Partially abstracted** — BCS submits on behalf of large portable producers; regulator sees aggregate, not producer-level data
- **No company validation** — no Companies House API integration at registration
- **No cross-EPR identity** — no shared producer ID across batteries, packaging, and WEEE obligations

---

## Gaps identified against EU Regulation 2023/1542

These obligations from the EU regulation have no equivalent in the current data model. They represent net-new entities required in a TO-BE model.

| Obligation | Entity needed | Priority |
|---|---|---|
| Art. 3 — expanded category schema | Extend BATTERY_CATEGORY (SLI, LMT, EV) | High — foundational for all other EU obligations |
| Art. 7 — carbon footprint declarations (EV, industrial, LMT) | CARBON_FOOTPRINT_DECLARATION | High — EV in force NI Feb 2025, industrial Feb 2026 |
| Art. 8 — minimum recycled content | RECYCLED_CONTENT_DECLARATION | Medium — applies Aug 2028 |
| Art. 10 — performance and durability | PERFORMANCE_DECLARATION | Medium — in force NI Aug 2024 |
| Art. 11 — removability / derogations register | DEROGATION_RECORD | Medium — in force NI Jan 2025 |
| Art. 12 — BESS safety | BESS_REGISTRATION | Medium — in force NI Aug 2024 |
| Art. 19–20 — CE marking register | CE_MARKING_RECORD | High — in force NI Aug 2024 |
| Art. 48–52 — supply chain due diligence | DUE_DILIGENCE_POLICY | High — in force NI Aug 2025 |
| Art. 56 — online marketplace obligations | MARKETPLACE_OPERATOR | Medium — in force NI Feb 2024 |
| Art. 71 — element-level recycling targets | Extend EXPORT_TRACKING / evidence model | Medium — applies Dec 2027 |
| Art. 77–78 — battery passport | BATTERY_PASSPORT | High — applies Feb 2027 |
| EU 2024/1252 — CRM Act risk assessment | CRM_RISK_ASSESSMENT | High — in force NI May 2025 |

---

## Comparison: Batteries EPR vs Packaging EPR data model

| Dimension | Batteries EPR (AS-IS) | Packaging EPR |
|---|---|---|
| Reporting cadence | Annual | Quarterly / granular |
| Producer visibility | BCS submits for large producers | Direct submission |
| Compliance driver | Obligation calculated from POM | Data directly drives financial outcomes |
| Regulator view | Scheme aggregate | Producer-level |
| Data dimensionality | Category + chemistry | Material + activity + nation |
| System fit | NPWD adapted from packaging | NPWD purpose-built for packaging |
