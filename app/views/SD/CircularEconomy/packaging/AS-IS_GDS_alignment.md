# AS-IS Packaging EPR — GDS Service Standard alignment
*Draft RAG assessment · DEFRA Discovery 2026 · for Confluence working draft*

Each sub-stage is rated against the [GDS Service Standard](https://www.gov.uk/service-manual/service-standard). Green = aligned. Amber = partially aligned or workaround in place. Red = does not meet the standard. Reasoning is given for Amber and Red rows; Green rows have a one-line note. Standards 6, 7, 8, 12 (team / agile / open code) sit at programme-team level rather than service-flow level and are not rated per sub-stage.

**Source artefacts:** [epr_packaging_blueprint.html](epr_packaging_blueprint.html) — activity chips, pain-points lane and gap (`c-gap`) markers.

---

## Stage 1 — Awareness & Assessment
*Determine if obligated under EPR*

| Sub-stage | RAG | Standards challenged | Notes / reasoning |
|---|---|---|---|
| 1.1 Find out about EPR via GOV.UK or trade body | 🟠 Amber | 1, 4 | • Information lives across GOV.UK and trade-body sites (INCPEN, BRC) — no single authoritative entry point<br>• No evidenced user research on whether producers actually find what they need |
| 1.2 Check turnover threshold (£1m / £2m) | 🟠 Amber | 4, 5 | • Producer self-assesses against published thresholds with no in-service calculator<br>• Threshold definitions complex; borderline cases require trade body or consultant advice |
| 1.3 Check packaging tonnage threshold (25–50t / 50t+) | 🟠 Amber | 4 | • Manual self-assessment; no estimator or worked examples<br>• Reliance on producer's internal data quality at this point |
| 1.4 Confirm: small / large / exempt status | 🔴 Red | 1, 2, 4 | • No single authoritative self-service eligibility tool — pain point flagged in blueprint<br>• Large/small boundary unclear without specialist help<br>• "Whole problem" (Std 2) not solved — eligibility decision is left to the producer and their advisors |
| 1.5 Decide: register direct or join a CSO | 🟠 Amber | 1, 2 | • No comparison information on CSO offers in service<br>• Decision frequently made off-system based on existing commercial relationships |

---

## Stage 2 — Account Creation & Enrolment
*Establish digital identity and team access*

| Sub-stage | RAG | Standards challenged | Notes / reasoning |
|---|---|---|---|
| 2.1 Create Defra ID or sign in | 🟢 Green | — | Uses Defra ID — modern federated identity; aligned with Std 11, 13 (common patterns) |
| 2.2 Review Companies House pre-filled organisation details | 🟠 Amber | 3, 11 | • CH integration exists and pre-fills (good)<br>• But CH data sometimes outdated and corrections are manual — joined-up experience (Std 3) breaks here |
| 2.3 Confirm approved person details | 🟠 Amber | 5, 9 | • In-service form covers basic details<br>• No verified-identity check on the approved person; relies on self-attestation |
| 2.4 Select reporting route (Direct / CSO) | 🟢 Green | — | In-service decision captured at this point — aligned with Std 4 |
| 2.5 Pay registration fee via GOV.UK Pay | 🟢 Green | — | GOV.UK Pay used — Std 11, 13 (common components) |
| 2.6 Add team members; assign admin and finance roles | 🟠 Amber | 4, 5, 9 | • Role granularity is limited — admin vs finance is coarse for a multi-team producer<br>• Returning users treated as new (no account memory across regimes) |
| 2.7 Nominate delegates with appropriate permissions | 🔴 Red | 4, 9, 11 | • Delegation managed by paper form and email, not in-service — explicit pain-point chip in blueprint<br>• No cross-regime identity — separate registrations for packaging, batteries, WEEE<br>• No audit trail of who delegated what to whom |

---

## Stage 3 — Registration
*Formal registration with environmental regulator*

| Sub-stage | RAG | Standards challenged | Notes / reasoning |
|---|---|---|---|
| 3.1 Await regulator review | 🔴 Red | 4, 10, 14 | • Statutory timeframe for regulator review not always met — explicit pain-point in blueprint<br>• No SLA tracking visible to producer<br>• No "you are here" view; producer cannot see where in the queue they sit |
| 3.2 Receive registration number on approval | 🟢 Green | — | Standard issue mechanism with GOV.UK Notify email |
| 3.3 Check dashboard status: Registered / Action Required | 🟠 Amber | 4, 10 | • Status indicator exists but lacks detail on what "Action Required" actually requires<br>• No drill-down from status to specific outstanding item |
| 3.4 PackUK notified — disposal fee liability triggered | 🟠 Amber | 2, 4 | • Liability is triggered server-side but producer has no view of expected magnitude<br>• "Whole problem" (Std 2) breaks — registration completes without producer understanding what they've just signed up to pay |

---

## Stage 4 — Data Submission
*Submit packaging POM data via RPD (H1/H2)*

| Sub-stage | RAG | Standards challenged | Notes / reasoning |
|---|---|---|---|
| 4.1 Collate internal packaging data by material type | 🟠 Amber | 1, 2 | • Template CSVs *are* published on GOV.UK guidance pages (organisation, activities, materials) — producers download, fill offline, then re-upload<br>• Templates live outside the service rather than as in-service structured data entry — file-handling and version risk remains the producer's<br>• Schemes absorb the data-quality burden upstream (per UR); regulator never sees the underlying mess |
| 4.2 Upload CSV to RPD (H1 January / H2 October) | 🟠 Amber | 4, 11 | • Manual CSV upload only — no API for direct reporters<br>• Cadence is twice yearly; no in-year visibility for regulators (Std 10) |
| 4.3 Review validation feedback; download error report | 🔴 Red | 4, 5 | • Validation error messages unclear — expert interpretation often required<br>• Errors discovered after upload, not pre-flight<br>• Diagnostic is a downloadable file — workflow becomes offline |
| 4.4 Fix errors and resubmit | 🔴 Red | 4 | • Resubmission required for minor data errors — no in-line correction<br>• Full file replacement; one bad row affects the whole submission |
| 4.5 Confirm 'Data Submitted' notification | 🟢 Green | — | Confirmation banner + history view present |
| 4.6 (CSO route) CSO submits POM data for all members via API or bulk upload | 🟠 Amber | 3, 9, 10 | • API exists for CSOs (good)<br>• But producer has no visibility of what was submitted on their behalf — joined-up experience (Std 3) breaks at the producer ↔ CSO boundary |

---

## Stage 5 — Financial Obligation
*Calculate and collect disposal fees via PackUK*

| Sub-stage | RAG | Standards challenged | Notes / reasoning |
|---|---|---|---|
| 5.1 Receive Notice of Liability (NoL) | 🔴 Red | 1, 2, 4 | • No forecasting tool — producers cannot project fee liability ahead of NoL — explicit gap in blueprint<br>• "Whole problem" (Std 2) not solved — fee arrives without context for the producer<br>• Pain point: fear of inadvertent non-compliance / unexpected liability |
| 5.2 Review fee breakdown (disposal + admin) | 🔴 Red | 2, 4, 10 | • PayCal methodology is a "black box" — producers distrust calculations — explicit gap in blueprint<br>• Modulation drivers (recyclability, material) not transparently surfaced<br>• No way to verify or query the calculation |
| 5.3 Pay invoice via GOV.UK Pay | 🟢 Green | — | GOV.UK Pay — Std 11, 13 |
| 5.4 Receive payment confirmation | 🟢 Green | — | Confirmation issued; payment receipt downloadable |
| 5.5 (System gap) Fee payments visibility | 🟠 Amber | 3, 10 | • Fee payments held outside NPWD — no single financial view across the producer's regulatory footprint<br>• Cross-system reconciliation manual at the regulator end |

---

## Stage 6 — Recycling Obligation
*Purchase PRNs to meet recycling targets*

| Sub-stage | RAG | Standards challenged | Notes / reasoning |
|---|---|---|---|
| 6.1 Calculate PRN tonnage obligation from POM data | 🟠 Amber | 3 | • Calculation logic exists but lives in NPWD, separate from RPD<br>• Producer must move between two systems to see one obligation — joined-up experience (Std 3) gap |
| 6.2 Purchase PRNs from accredited reprocessors / exporters | 🔴 Red | 2, 3, 14 | • PRN market unregulated by service — price volatility not managed by regulator (gap in blueprint)<br>• PRN marketplace is external / third-party — outside the service entirely<br>• "Whole problem" (Std 2) not solved — producer is dropped from a regulated journey into an unregulated market |
| 6.3 Upload PRN evidence certificates to NPWD | 🔴 Red | 3, 11 | • Separate system (NPWD), separate workflow — fragmentation of the producer journey<br>• PRN obligation (NPWD) and fee data (PackUK) in separate systems — explicit pain-point chip<br>• PRN fraud risk — duplicate or invalid certificates hard to detect |
| 6.4 Monitor NPWD evidence allocation dashboard | 🟠 Amber | 3, 10 | • Dashboard exists in NPWD but isolated from RPD compliance view<br>• Performance / shortfall not visualised against target |

---

## Stage 7 — Audit & Compliance
*Ongoing regulatory oversight and enforcement*

| Sub-stage | RAG | Standards challenged | Notes / reasoning |
|---|---|---|---|
| 7.1 Monitor compliance status: Pending / Compliant / At Risk | 🟠 Amber | 4, 10 | • Status badge exists but split across NPWD + RPD<br>• No automated At Risk warning — non-compliance discovered late (explicit pain-point) |
| 7.2 Receive notification when compliance confirmed | 🟢 Green | — | GOV.UK Notify email — common pattern |
| 7.3 Download compliance certificate (PDF) | 🟢 Green | — | PDF download in-service |
| 7.4 Respond to audit requests or data queries | 🟠 Amber | 3, 4 | • Notification triggers in-service<br>• But responses commonly handled by email outside the service — audit trail breaks |
| 7.5 Respond to enforcement notice if non-compliant | 🔴 Red | 1, 2, 4, 10 | • No automated enforcement triggers — regulator action is reactive — explicit gap in blueprint<br>• Compliance certificate process not fully automated — delayed<br>• Fear of inadvertent non-compliance due to complex rules — pain-point chip<br>• Non-compliance discovered late — producers not warned when At Risk |

---

## Summary

| Stage | Green | Amber | Red | Headline |
|---|---|---|---|---|
| 1. Awareness & Assessment | 0 | 4 | 1 | No single eligibility tool; producers self-classify with consultant support |
| 2. Account Creation & Enrolment | 3 | 3 | 1 | Defra ID & GOV.UK Pay strong; delegation off-system is the blocker |
| 3. Registration | 1 | 2 | 1 | Approval works but transparency on regulator review is weak |
| 4. Data Submission | 1 | 3 | 2 | Upload-error-retry loop is the worst-rated journey moment |
| 5. Financial Obligation | 2 | 1 | 2 | PayCal "black box" + no forecasting = producer flying blind |
| 6. Recycling Obligation | 0 | 2 | 2 | PRN purchase drops producer into an unregulated external market |
| 7. Audit & Compliance | 2 | 2 | 1 | Reactive enforcement; no At Risk warning is the headline gap |
| **Totals** | **9** | **17** | **10** | **9 / 36 sub-stages fully aligned (25%)** |

## Standards most commonly challenged across the AS-IS journey

| Standard | Times rated < Green | Primary failure pattern |
|---|---|---|
| **4 — Make the service simple to use** | 16 | Off-system workarounds (email, paper forms, expert interpretation) at most decision moments |
| **3 — Provide a joined-up experience** | 9 | Two systems (RPD + NPWD) and two cost centres (PackUK + PRN market) are not stitched together |
| **2 — Solve a whole problem** | 7 | Eligibility, fee forecasting and PRN purchase each leave the producer to fill the gap |
| **10 — Define success / publish performance data** | 7 | No SLA visibility on regulator review; no At Risk warning; no in-year visibility |
| **1 — Understand users and their needs** | 6 | No evidenced UR underpinning awareness, fee transparency, or PRN market navigation |

---

## Recommended use in Confluence

- Paste each Stage table as a separate section in a working page
- Use the RAG to drive prioritisation conversations with policy & service teams
- Pair this RAG view with the [TO-BE blueprint](TO-BE_epr_packaging_blueprint.html) to show what each Red moves to
- Re-rate when UR validates or refutes a pain-point chip; treat this as a living draft, not a fixed verdict

---

*Status: draft v1 · derived from AS-IS blueprint chips · not yet validated with users · 2026-06-02*
