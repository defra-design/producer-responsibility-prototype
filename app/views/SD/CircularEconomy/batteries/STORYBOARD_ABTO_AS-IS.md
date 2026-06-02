# Storyboard — ABTO / ABE AS-IS journey
*EPR for Batteries · DEFRA Discovery 2026*

End-to-end story of an Approved Battery Treatment Operator / Approved Battery Exporter navigating the current service. Eight frames, one recurring protagonist (Marcus, an operations manager at an ABTO site that also exports), focused on validated pain points from the AS-IS blueprint and the Stakeholder UR June 2026 session.

**Usage:** paste the LOCKED STYLE RECIPE from [STORYBOARD_STYLE.md](STORYBOARD_STYLE.md) before each scene prompt below. The LOCKED STYLE is the master; scenes here are deltas on top of it.

**Image filenames:** save to `images/abto-pain-1.jpeg` through `images/abto-pain-8.jpeg`.

**Protagonist (recurring):** Marcus — Black man, mid-40s, close-cropped greying hair, practical workwear (open-collar polo or fleece under a hi-vis gilet depending on scene). Calm, methodical. Appears in frames 1, 3, 4, 5, 7.

**Supporting cast (diversity targets):** Hana, admin colleague at the ABTO (East-Asian woman, 20s, frames 2 and 8); EA approval officer (white woman, 30s, frame 4); site operative (mixed-heritage woman, 30s, walking stick — visible disability, frame 6); BCS account manager (white man, 50s, reading glasses, frame 7).

---

## Frame 1 — "Am I an ABTO, an ABE, or both?"

**Step title:** Working out the classification — paper regs, no decision tool

**Image prompt (delta on LOCKED STYLE):**
```
Marcus sits at a desk in a small workshop office, a printed regulation document open in front of him with a yellow highlighter resting on the page. To one side: a printout of a permitting summary, a battery chemistry list, a notepad with handwritten ABTO / ABE / both? scribbled at the top. A laptop is open but showing an abstracted, unhelpful GOV.UK page — no readable text, no interactive tool. Through the window behind him, a yard with skip containers and a battery collection vehicle is partially visible. Practical office light. The artefact is the highlighted paper regulation — the decision is made on paper, not in a tool.
```

**Key feature:** Operator self-classifies from static regulation text · no interactive ABTO / ABE decision tool

**Activity description**
- *Front-stage:* Marcus reads the Waste Batteries Regulations to work out whether his site qualifies as an ABTO (because they sort and treat A&I batteries) or an ABE (because they export), or both. He compares the activities the site actually does against the operator categories in the regs.
- *Backstage:* Nothing happens in NPWD. EA has no visibility of a prospective applicant working through the classification. There is no audit trail of the reasoning by which the operator decides to apply as ABTO vs ABE.

**Pain point**
There is no interactive classification or eligibility tool for operators — the binary "ABTO if sort/treat; ABE if export" decision is buried in regulatory text. Operators frequently apply in the wrong category or for the wrong battery type; downstream this lands as queries in NPWD with no in-system response mechanism. (Validated: AS-IS Stage 1 pain points; Stakeholder UR June 2026 — "If A&I batteries AND if sorting or treatment then need to register as an ABTO… If A&I batteries AND if exporting then need to register as an ABE.")

---

## Frame 2 — "Assembling the paper pack"

**Step title:** The 8-step application + supporting documents — a paper-heavy ritual

**Image prompt (delta on LOCKED STYLE):**
```
Hana, a young East-Asian admin colleague in her 20s (smart-casual, neat tied-back hair), stands at a printer in the corner of the workshop office, collecting a fresh stack of printed documents. The growing pile on the adjacent desk includes a printed environmental permit, a Companies House certificate, an insurance schedule, a site plan and a typed methodology document — the supporting pack for an ABTO/ABE application. A laptop on the desk shows an abstracted 8-step form interface, partway through, no readable text. The printer is mid-job, paper feeding into the tray. Practical office light. The artefact is the paper pack — the form on the screen is only one part of the work.
```

**Key feature:** 8-step NPWD form · multiple supporting documents (permits, convictions, methodology) · no upfront validation of completeness

**Activity description**
- *Front-stage:* Hana assembles the supporting document pack — environmental permit, Companies House certificate, public liability insurance, site plan, methodology statements, conviction declarations. She and Marcus complete the 8-step NPWD application form per battery category, per site.
- *Backstage:* NPWD accepts the form and supporting documents but cannot validate the pack's completeness against the EA's internal technical checklist (the "Best Practice template" — three documents the EA expects but which are listed offline). Incomplete packs surface only at assessment, weeks later.

**Pain point**
The "Best Practice" template that EA uses to assess conditions of approval is not embedded in NPWD — the 3 required documents (TBC in current notes) live in a separate technical checklist that the operator never sees up front. Applications are routinely submitted without all needed information, generating off-system query loops by email. (Validated: AS-IS Stage 6 pain points; Stakeholder UR June 2026 — "OPPORTUNITY: Incorporate the 'Best Practice' template in the digital service. ABTO needs to provide 3 docs… EA have a technical checklist for conditions of approval → Best Practice template.")

---

## Frame 3 — "Pay first, prove eligibility later"

**Step title:** Cheque to EA, no invoice, no clock until payment is verified

**Image prompt (delta on LOCKED STYLE):**
```
Marcus at his desk, mid-act of writing a paper cheque. A printed payment instruction sheet lies beside the cheque book — the only "invoice" the operator gets. A franked envelope addressed to EA is propped against a mug. The laptop on the desk shows an abstracted account-status page in a "pending payment" state, no readable text. A small calendar on the wall has the current date circled and a question mark next to a date 12 weeks away. Soft afternoon light. The artefacts are the cheque and the envelope — the payment channel is analogue.
```

**Key feature:** Pay by cheque, BACS or Worldpay direct to EA · no invoice issued · 12-week assessment clock does not start until payment is manually verified

**Activity description**
- *Front-stage:* Marcus writes a cheque to EA, posts it. Alternatively the operator pays by BACS or Worldpay (credit/debit card). There is no invoice — they pay from a published charging scheme. The payment instruction sheet is the only document linking the payment to the application.
- *Backstage:* EA's finance team (SSCL / SOP) receives the payment. Cheque and BACS payments are manually verified before being matched to the application record in NPWD. Only then does the 12-week statutory assessment clock start.

**Pain point**
The payment channel is fragmented (cheque, BACS, Worldpay), the assessment clock is gated on manual verification, and if Marcus's organisation later fails the criteria — e.g. doesn't hold the right waste permit for an ABTO — the payment generates a manual refund via SSCL, off-system. ABTO/ABE size band (Small vs Large by tonnage — 15 t of portable evidence is the documented threshold) is also calculated outside NPWD. (Validated: Stakeholder UR June 2026 — corrects the earlier "via invoice" framing; "12 weeks to assess application starts once payment accepted"; "Cheque & BACS payments have to be manually verified"; "Someone could make the payment as an ABTO, but they might fail the criteria… therefore a refund would be due.")

---

## Frame 4 — "The 12-week wait, sometimes much longer"

**Step title:** Off-system email queries · application stalls invisible to the operator

**Image prompt (delta on LOCKED STYLE):**
```
Two-part composition implied within one wide frame. Foreground left: Marcus at his desk, scrolling through an email inbox on his laptop — abstracted email list, the most recent email unread, no readable text. His expression is patient frustration. Foreground right: a white EA approval officer in her early 30s (glasses, neat blouse, lanyard) at a different desk in a different office, typing a query email to the operator, a printed application pack open beside her, a yellow sticky note on top reading nothing legible. The two figures are spatially separated to telegraph the off-system back-and-forth. Soft office light in both halves. No NPWD on screen anywhere.
```

**Key feature:** Application queries handled by email, not in NPWD · up to 12 weeks (sometimes 5+ months) in "Queried" state · no automated alert when statutory deadline approaches

**Activity description**
- *Front-stage:* Marcus's application moves into "Queried" state. EA emails him for further information; he replies; EA emails again. The email thread is the operator's only view of progress.
- *Backstage:* EA holds the application in one of the OE-pipeline states (Started / Submitted / Queried / Due for Determination / etc.) in NPWD, but the substantive content of queries and replies lives in EA inboxes and shared drives — not the regulatory record.

**Pain point**
The OE pipeline has 10 states and EA has applications stalled in Queried for over 5 months (e.g. Veolia ES stalled since November 2023 in the AS-IS reference). There is no in-NPWD query/response mechanism, no automated alert when an application hits Due for Determination, and ABTO renewals collide with the busiest quarterly-return time of year. (Validated: AS-IS Stage 6 pain points; Stakeholder UR June 2026 — "ABTO applications take up to 12 weeks to process. More assessment to do. These happen at the busiest time of the year.")

---

## Frame 5 — "BT, BS, BE — per site, per chemistry, every year"

**Step title:** Approval codes issued — annual renewal is a manual record, documents auto-carry-forward

**Image prompt (delta on LOCKED STYLE):**
```
Marcus at his desk opening a thin paper envelope, a formal-looking approval letter visible in his hand — abstracted, no readable text, with a recognisable government masthead. On the desk beside him: a printed table of approval codes (BT / BS / BE codes implied as a column of short codes, no readable text), one row per site per chemistry. A laptop is open showing a generic NPWD operator page, no readable text. A wall calendar shows the next year already marked with a renewal date — a small repeated annotation suggesting this happens every year. Soft afternoon light. The artefacts are the letter, the table of codes and the calendar — the annual cadence is the story.
```

**Key feature:** BT / BS / BE codes per site per battery category · annual renewal · supporting documents auto-carry-forward year-on-year

**Activity description**
- *Front-stage:* Marcus receives an approval letter and a set of operator codes — one per combination of site × battery category. He updates the site's compliance records and prepares to issue evidence.
- *Backstage:* The annual renewal is implemented as a new approval record each year, copying the previous year's supporting documents forward without forcing the operator to re-upload. Conditions of approval are stated in policy but enforcement is reactive — Reg 67 record-keeping is not a Condition of Approval, so EA cannot easily mandate the format or verify the content of operator records.

**Pain point**
Supporting documents auto-carry-forward year-on-year — permits, insurance, methodologies can become stale without anyone noticing, because the operator is not forced to re-upload at renewal. The operator-side renewal is a manual administrative task with no in-system reminder or expiry workflow; combined with a 12-week assessment, the annual cycle eats into operational time. (Validated: AS-IS Stage 6 pain points — "Documents auto-carry-forward on annual renewal — stale documentation risk"; "Annual renewal requires manual new approval record — no automated expiry or renewal workflow"; "Reg 67 record-keeping is not a Condition of Approval".)

---

## Frame 6 — "The site at full chat"

**Step title:** Receiving, sorting, treating — physical work the regulator cannot see

**Image prompt (delta on LOCKED STYLE):**
```
Wide industrial scene inside an ABTO treatment hall. A mixed-heritage female site operative in her 30s (hi-vis vest over fleece, safety gloves, a walking stick resting against a pallet beside her — visible disability) is tipping a large collection box of loose used batteries onto a sorting belt. Behind her: caged pallets stacked with assorted spent batteries by rough category, a forklift mid-move, corrugated walls, a treatment conveyor moving battery cells along into the background. A clipboard with a handwritten daily intake tally hangs from a hook on a pillar. Overcast light through high windows. Practical, physical, purposeful. The site is the artefact; no screens visible.
```

**Key feature:** Daily operational reality of an ABTO site · inter-site material movement and sorting happen entirely physically · NPWD has no operational visibility

**Activity description**
- *Front-stage:* The site receives loads from BCS-arranged collections, sorts batteries by chemistry, treats them on-site or holds them awaiting transfer or export. Tonnage in / out is logged daily on a clipboard for later reconciliation.
- *Backstage:* The day-to-day data lives on paper and operator spreadsheets. NPWD sees only the quarterly Reg 66 return that summarises this activity. EA's inspection regime is the only way to verify what actually happened — and inspections are scheduled, not real-time.

**Pain point**
ABTOs can move waste between sites when material has been stored too long, frustrating EA inspection — site-to-site movement is not tracked in NPWD. **Carouseling** is structurally possible: the same physical batteries can have evidence raised against them multiple times because the system does not link evidence-to-material. Li-ion battery fires occur weekly in the waste system, but NPWD captures no operational fire or incident data. (Validated: AS-IS Stage 5 and Stage 6 pain points; Stakeholder UR June 2026 — "Carouseling — issue evidence on batteries multiple times"; "ABTOs can move waste from one site to another, when it has been stored for too long, so that EA can't catch them out".)

---

## Frame 7 — "Issuing the BEN"

**Step title:** Create the evidence note · select scheme · enter tonnage · no amendment after issue

**Image prompt (delta on LOCKED STYLE):**
```
Two figures in a small ABTO admin office. Marcus is seated at a desk, looking at a laptop screen that shows an abstracted evidence-note form — three or four input fields visible in skeleton form (dates, scheme, tonnage), no readable text. Standing next to him, leaning over to look at the screen, is a white BCS account manager in his early 50s, reading glasses pushed up on his head, holding a printed scheme statement. A printed copy of an evidence note (BEN) sits between them on the desk — masthead recognisable but no readable text. Their expressions are professional and collaborative — the agreement between ABTO and scheme is being recorded together. Practical office light.
```

**Key feature:** BEN created by ABTO Super User / AP · agreement with scheme on tonnage · no acceptance date, no acceptor identity, no amendment after issue · rejection reason not visible

**Activity description**
- *Front-stage:* Marcus creates a BEN in NPWD — date from, date to, scheme, tonnage. The BCS account manager confirms the agreement in advance (often a set tonnage). The scheme accepts the BEN through their dashboard (or rejects it, in which case it has to be reissued from scratch — there is no amendment path).
- *Backstage:* EA reconciles BEN issuance against scheme obligations after lockdown date. 318 BENs were issued across the regime in 2025; only 4 inter-scheme transfers happened in the same year. EA's reconciliation between BCS submissions and ABTO Reg 66 data happens in a separate "Desktop Monitoring" workbook outside NPWD.

**Pain point**
Evidence notes cannot be amended after issue — rejected notes must be reissued from scratch, and the rejection reason is not visible to the issuing ABTO. The note itself carries insufficient information: no acceptance date, no record of who accepted. There is no automated cross-reference between notes issued and physical treatment volumes, so a compliant evidence position does not confirm genuine recycling activity (the lead-acid distortion sits inside this gap). (Validated: AS-IS Stage 6 pain points; Stakeholder UR June 2026 — "Evidence note can't be amended, would need to re-issue the evidence & can't see the reason why it has been rejected"; "The level of info in an Evidence Note is insufficient. Can't see date of acceptance, or by whom"; "318 Evidence Notes issued in 2025… 4 inter-scheme transfers".)

---

## Frame 8 — "The Reg 66 return + the Desktop Monitoring workbook"

**Step title:** Quarterly portable + annual A&I returns · cross-checked in grey-IT Excel outside NPWD

**Image prompt (delta on LOCKED STYLE):**
```
Wide composition. Foreground left: Hana, the young East-Asian admin colleague, at a desk in the ABTO office, finishing a quarterly return on a laptop — abstracted Excel-style grid visible, no readable text, a printed Reg 66 instruction sheet beside the keyboard. Foreground right: an implied separate location — the EA office — with a desk visible at an angle, holding an open laptop showing an abstracted "Desktop Monitoring" spreadsheet (clearly different from NPWD; multiple tabs visible along the bottom, no readable text). A SharePoint-style file icon and an email envelope icon are abstracted near the EA laptop, telegraphing that discrepancies trigger off-system contact. Soft office light in both halves. The gap between the operator's NPWD submission and EA's grey-IT reconciliation is the subject.
```

**Key feature:** Quarterly Reg 66 portable return + annual A&I return submitted via NPWD · EA cross-checks in "Desktop Monitoring" Excel workbook outside NPWD · discrepancies chased by email and SharePoint

**Activity description**
- *Front-stage:* Hana submits the quarterly Reg 66 return for portable batteries and the annual return for A&I — same submission pattern but different cadence. Returns must include waste accepted by chemistry, treated tonnage, exported tonnage. Annual A&I goes to OPSS, not EA.
- *Backstage:* EA receives the return into NPWD, then exports to a "Desktop Monitoring" Excel workbook to reconcile against BCS / producer submissions. When a discrepancy is detected, EA contacts both the ABTO and the BCS manually via SharePoint and email. Reports only include "Submitted" or "Accepted" status — Started / Returned items are invisible. Where the ABTO sits in another devolved nation, EA cannot access the submission process at all.

**Pain point**
The ABTO/ABE Desktop Monitoring workbook is grey IT — the most operationally important reconciliation in the regime lives outside the regulatory system of record. The devolved blind spot is genuine: if Marcus's site were in Scotland, EA would have to phone SEPA to chase a scheme–ABTO discrepancy. Reports omit Started / Returned data, silently understating rejected volume. And the chemistry template excludes EV / LMT / SLI, so as the market shifts the data shape stops describing what's actually being processed. (Validated: AS-IS Stage 5 pain points; Stakeholder UR June 2026 — "Data goes into 'ABTO/ABE Desktop Monitoring' Excel workbook… This is outside of NPWD ('grey IT')"; "Regulators then compare the waste data against the BCS/Producer submissions… outside of NPWD"; "Where the ABTO is in another part of the UK, we can't access the data submission"; "'Submitted' or 'Accepted' data gets included in reports. 'Started' or 'Returned' doesn't".)

---

## Cross-frame summary — the cumulative pain

| # | Stage | Operator feels | Regulator feels | The gap |
|---|---|---|---|---|
| 1 | Classify | "ABTO, ABE or both?" | Nothing — no visibility | No interactive classification tool |
| 2 | Apply | "Will this pack pass?" | "Another incomplete submission" | Best Practice template is offline |
| 3 | Pay | "Did the cheque arrive?" | Manual cheque/BACS verification | Payment channel is analogue; refunds manual via SSCL |
| 4 | Wait | "Where is my application?" | "Email thread is the record" | No in-NPWD query mechanism |
| 5 | Approve | "Renewal again already" | Carry-forward docs unchecked | No expiry or re-upload workflow |
| 6 | Treat | Physical, daily, paper logs | Visible only via inspection | No operational visibility; carouseling possible |
| 7 | Issue | "Can't amend, can't see why rejected" | "318 notes, manually reconciled" | Evidence note schema too thin |
| 8 | Reconcile | NPWD submission "accepted" | Desktop Monitoring Excel grey IT | Reconciliation lives outside the system of record |

The single thread across frames 3–8 is that **the regulatory system of record (NPWD) only captures a fraction of the ABTO/ABE relationship with the regulator** — payment, queries, day-to-day operations, evidence reconciliation and devolved coordination all live outside it. Replacement service design needs to decide what is brought *inside* the system and what is intentionally left to phone-and-spreadsheet.

---

## Related artefacts

- Master style: [STORYBOARD_STYLE.md](STORYBOARD_STYLE.md)
- Companion storyboard (Large Producer LP journey): [STORYBOARD_LP_AS-IS.md](STORYBOARD_LP_AS-IS.md)
- Existing AS-IS storyboard (per-stage, multi-actor): [STORYBOARD_STYLE.md](STORYBOARD_STYLE.md) — "STAGE PROMPTS" section
- Validated pain points (filterable): [AS-IS_epr_batteries_blueprint.html](AS-IS_epr_batteries_blueprint.html) — toggle "Validated only" pill
- Stakeholder UR June 2026 source: [insights/stakeholder-call-opportunities.md](insights/stakeholder-call-opportunities.md)
- Shared regulator capabilities: [../shared/capabilities.html](../shared/capabilities.html)
