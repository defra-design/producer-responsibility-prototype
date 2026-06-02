# Storyboard — Large Producer AS-IS journey
*EPR for Batteries · DEFRA Discovery 2026*

End-to-end story of a large portable battery producer (≥1 tonne placed on market) navigating the current service. Eight frames, one recurring protagonist (Anya, a compliance manager), focused on validated pain points from the AS-IS blueprint.

**Usage:** paste the LOCKED STYLE RECIPE from [STORYBOARD_STYLE.md](STORYBOARD_STYLE.md) before each scene prompt below. The LOCKED STYLE is the master; scenes here are deltas on top of it.

**Image filenames:** save to `images/lp-pain-1.jpeg` through `images/lp-pain-8.jpeg`.

**Protagonist (recurring):** Anya — woman, late 30s, mixed South-Asian heritage, shoulder-length dark hair, smart-casual professional attire (navy blazer or knit jumper over collared shirt). Glasses optional but consistent. Expression generally focused; varies by frame to telegraph the pain. Appears in frames 1, 3, 4, 6, 7, 8.

**Supporting cast (diversity targets):** male BCS account manager (white, 40s, frame 2); warehouse colleague (East-Asian, 20s, hearing aid — disability representation, frame 4); EA officer (Black, 50s, frame 5); scheme treasurer (white, 60s, reading glasses, frame 8).

---

## Frame 1 — "The threshold moment"

**Step title:** Crossing the 1-tonne line — discovering the large-producer obligation

**Image prompt (delta on LOCKED STYLE):**
```
Anya at a desk in a battery distributor's small office. She is looking at a printed annual sales summary in her hand — a simple table of tonnage figures — her expression a mix of concentration and dawning concern. A laptop on the desk shows a static GOV.UK guidance page, abstracted; no readable text. Beside the laptop, a printed page of dense regulatory text sits face-up. A potted plant and a window with diffuse spring light frame the desk. No interactive tools visible — only static documents and a screen that does not help. The artefact is the sales summary; the gap is the absence of a calculator or eligibility tool.
```

**Key feature:** Static GOV.UK guidance · no interactive classification tool · no comparison of compliance routes

**Activity description**
- *Front-stage:* Anya reads "Waste batteries: producer responsibility" on GOV.UK. She works out from the annual sales summary that the business has crossed 1 tonne portable placed on market. She realises she must use a Battery Compliance Scheme — there is no direct route for large portable producers.
- *Backstage:* Nothing happens in NPWD. EA has no visibility of this realisation. No record exists that the producer is on the verge of becoming subject to obligation.

**Pain point**
LMT, EV and BESS obligations are not clearly covered on GOV.UK; classification rules are not signposted; no interactive tool exists to help Anya confirm her category or threshold. The decision to engage with a BCS is one she has to make from policy text. (Validated: AS-IS blueprint Stage 1 pain points.)

---

## Frame 2 — "Phoning round the schemes"

**Step title:** Choosing a Battery Compliance Scheme — entirely off-system

**Image prompt (delta on LOCKED STYLE):**
```
A male BCS account manager in his early 40s (white, neat beard, casual shirt) sits at a desk in a comfortable scheme office. He is on a phone headset, mid-conversation, with a printed member-application pack in front of him. A few generic brand pamphlets fan out on the desk. He is calm, professional, mid-pitch — the negotiation is commercial. The frame implies the producer is on the other end of the line, unseen. Soft daylight from a window. No screens that matter — the artefact is the printed application pack and the phone. The handoff is analogue.
```

**Key feature:** BCS joining entirely off-system — analogue–digital handoff invisible to NPWD

**Activity description**
- *Front-stage:* Anya phones around the four remaining UK BCS to compare offers. There is no comparison tool, no published price, no service-side guide. She negotiates a commercial relationship, signs a member agreement, and pays a scheme fee.
- *Backstage:* No NPWD record. EA cannot see that a new large producer has joined the regulated population until the scheme's annual Member File submission arrives. If the producer joins outside the window, they are invisible for months.

**Pain point**
Producers must select a BCS with no tool, no comparison, no published cost data. The critical handoff between unregulated and regulated status — joining a scheme — sits entirely outside the regulatory system. EA has no real-time view of new joiners. (Validated: AS-IS Stage 1 pain points.)

---

## Frame 3 — "Handing over the keys"

**Step title:** BCS sets up the producer in NPWD — Anya has no account

**Image prompt (delta on LOCKED STYLE):**
```
Anya at her desk, sliding a small folder of printed documents across the desk toward the viewer — a Companies House certificate, a signed Word-form approved-person declaration with a wet-ink signature, and her sales summary. Her expression is mildly resigned: she is handing over data she cannot access herself. A laptop is open showing a generic email composition window (abstracted, no readable text). No NPWD on screen. Soft office light. The folder is the artefact — paper, not pixels.
```

**Key feature:** Large producer has no NPWD account · approved-person declaration on paper · Companies House cert uploaded manually

**Activity description**
- *Front-stage:* Anya completes a Word-form approved-person declaration (Form LIT 10397), scans her Companies House certificate, and sends them to the BCS by email. The BCS creates her organisation record in their own systems. She gets a scheme portal login but no NPWD account.
- *Backstage:* The BCS hand-keys producer details into NPWD. EA holds her CH certificate in NPWD as an attachment, not via API. Her approved-person form is filed in EA's Excel delegation tracker. No audit trail exists for her changes.

**Pain point**
Anya cannot see or verify her own registration data in NPWD — the BCS submits on her behalf and she has no read access. There is no Companies House API verification, no GOV.UK One Login, no cross-EPR identity. All three roles — super user, signatory, delegated authority — sit with the BCS, and her producer-side approved person is recorded only on paper. (Validated: AS-IS Stage 2 and Stage 3 pain points.)

---

## Frame 4 — "The quarterly tally"

**Step title:** Compiling POM data — chemistries that don't fit, sometimes on a whiteboard

**Image prompt (delta on LOCKED STYLE):**
```
Anya in a small warehouse storeroom, standing with a clipboard, looking at a whiteboard mounted on the wall. The whiteboard is divided into rough columns — handwritten tonnage tallies for the quarter, abstracted, with smudges and ticks. Beside her, a younger male East-Asian colleague in his 20s (visible hearing aid in his right ear, hi-vis vest over hoodie) is moving a pallet stacked with consumer battery multipacks. The artefact is the whiteboard — improvised, manual data capture. Pallets of boxed batteries behind them. Practical warehouse light from overhead fluorescents.
```

**Key feature:** Producer data sometimes captured on a whiteboard tally · only 3 chemistry buckets in NPWD (lead-acid, NiCd, "other")

**Activity description**
- *Front-stage:* Anya gathers POM data internally for the quarter. The business tracks imports informally — sometimes on a warehouse whiteboard. She translates real product chemistries (Li-ion, NiMH, Li-poly, alkaline) into NPWD's three permitted categories: lead-acid, NiCd, and "other" — everything else lumped together.
- *Backstage:* The BCS will later receive this data and front-load validation: chasing variances, querying significant changes, narrating the submission to speed regulator approval. The data-quality burden lands on the scheme, not the producer.

**Pain point**
NPWD chemistry categories exclude Li-ion, NiMH, EV, LMT and SLI — the producer is forced to flatten meaningful product detail into three buckets that no longer match the market. Internal data hygiene is not enforced anywhere upstream. The scheme absorbs the burden, so the regulator never sees the underlying mess. (Validated: AS-IS Stage 4 pain points; Stakeholder UR June 2026.)

---

## Frame 5 — "The Excel goes in"

**Step title:** BCS uploads the 9-tab MDS — one error and the whole file fails

**Image prompt (delta on LOCKED STYLE):**
```
A Black female EA officer in her early 50s (close-cropped natural hair, plain dark cardigan, lanyard) at a desk in an EA office, looking at a laptop screen with a faint frown. The screen shows an abstracted error report — a list of red flags against a tabular file, no readable text. A printed copy of an Excel template sits beside the keyboard with handwritten annotations. A mug of tea, half-drunk. The scene is quiet, focused, slightly weary — this is routine work. Soft office light through a venetian blind. The producer (Anya) is not in this frame: she is structurally invisible at this point.
```

**Key feature:** 9-tab MDS Excel template (v2013) · server-side validation post-upload · whole-file failure on one error

**Activity description**
- *Front-stage:* The BCS uploads the Member Detail Submission — a 9-tab Excel workbook covering members, joiners, leavers, POM and waste data. Server-side validation runs automatically. One error in a 176-member file fails the entire submission. The BCS downloads the error XLSX, fixes offline, and re-uploads the whole file.
- *Backstage:* EA reviews accepted MDS files. Approved member data is applied overnight, not immediately. There is no per-member selective correction. Anya, the producer, sees none of this.

**Pain point**
Producer is invisible: large portable producers cannot see or verify their own POM data in NPWD. One MDS error fails an entire 176-member submission with no selective correction. Chemistry template excludes EV/LMT/SLI — the file is the wrong shape for the regulation it implements. (Validated: AS-IS Stage 4 pain points; the Q1 gate locks Q2/Q3/Q4 until Q1 is accepted.)

---

## Frame 6 — "The lockdown"

**Step title:** Waiting on Q1 acceptance — Q2, Q3, Q4 frozen behind it

**Image prompt (delta on LOCKED STYLE):**
```
Anya at her desk, looking at her laptop with crossed arms. The laptop screen shows a generic scheme portal — abstracted, with a tile or status row clearly in a "waiting" or pending state, no readable text. A wall calendar to one side has the current quarter visibly marked; the next two quarters are blank. Her expression is patient frustration — she has done her part and the system has gone quiet. A cooling cup of coffee beside the laptop. Soft afternoon light. The artefact is the calendar, indicating time passing while nothing moves.
```

**Key feature:** Q1 must be accepted before Q2/Q3/Q4 can be submitted · sequential bottleneck

**Activity description**
- *Front-stage:* Anya waits. Her data is in the BCS's hands, the BCS's data is in NPWD, and NPWD is waiting on EA acceptance of Q1 before Q2 can move. She has no view of where her submission sits, no automated alert, no expected timeline.
- *Backstage:* EA reviews Q1 manually, exports to spreadsheet for Reg 66 cross-checks, applies formulas by hand. SmartView (the separate plugin) supports risk profiling but doesn't notify anyone. EA's "Desktop Monitoring" Excel sits alongside NPWD as the de facto reconciliation tool.

**Pain point**
Q2/Q3/Q4 locked until Q1 accepted — a sequential bottleneck where one stalled regulator review delays an entire year of submissions. No automated alerts; no in-year visibility for the producer; no producer-level view of obligation position. EA's cross-checking lives in grey IT outside NPWD. (Validated: AS-IS Stage 4 and Stage 5 pain points; Stakeholder UR June 2026 confirms the Desktop Monitoring workbook is grey IT.)

---

## Frame 7 — "The certificate I never see"

**Step title:** Evidence reconciliation happens at scheme level — producer has no compliance view

**Image prompt (delta on LOCKED STYLE):**
```
Anya at her desk on the phone, listening rather than speaking, expression carefully neutral. On the laptop in front of her: a generic scheme portal showing an abstracted obligation status — a single number or simple dial, no producer-level breakdown, no readable text. Beside the laptop: an envelope from her BCS, opened, with a printed scheme statement protruding — implying she is being told her position rather than seeing it directly. Soft side light. The artefact is the envelope; the scene is one of receiving information, not interrogating it.
```

**Key feature:** Obligation calculated at scheme aggregate · no producer-level view · no direct compliance certificate

**Activity description**
- *Front-stage:* The BCS reconciles BENs against the scheme's aggregate obligation. Anya receives an annual statement from the scheme telling her she is compliant. She has no way to verify her contribution to the scheme's obligation, no direct view of the BENs raised against her tonnage, no Certificate of Compliance issued in her name.
- *Backstage:* ABTOs issue BENs to the scheme. The scheme accepts, rejects or transfers them. EA's reconciliation between BCS submissions and ABTO Reg 66 data happens in a separate workbook, not NPWD. Carouseling — repeated issuance against the same physical batteries — is structurally possible. Lead-acid evidence dominates because it's cheaper than genuine portable collection.

**Pain point**
Obligation is a scheme aggregate only — no producer-level breakdown visible to anyone. The producer trusts the scheme; the scheme trusts the lead-acid loophole. Specialist lithium plants struggle to sell evidence; collected lithium sits in storage with no demand pull. Anya's "compliance" is whatever the scheme tells her it is. (Validated: AS-IS Stage 6 pain points; May 2026 UR — lead-acid distortion confirmed across all four BCS; storage / evidence-timing flaw.)

---

## Frame 8 — "The payment maze"

**Step title:** Paying scheme + regulator — two channels, no joined-up view

**Image prompt (delta on LOCKED STYLE):**
```
Anya at her desk, head slightly tilted as she compares two paper artefacts side by side: a scheme membership invoice (with a recognisable header, no readable text) and an EA-issued payment letter / remittance advice (plain government-issued document). On her laptop screen: an abstracted online banking page in the background. A scheme treasurer figure is implied off-frame — a man in his 60s, reading glasses, white, briefly visible at a doorway holding a clipboard, just to suggest the commercial relationship. Anya's expression is methodical but unenthusiastic — this is admin, fragmented across multiple parties. Soft afternoon light. The artefacts are the two invoices; the gap is the absence of a single payment view.
```

**Key feature:** Scheme membership fee (commercial) + EA registration fee (BACS / cheque) · no consolidated view · no in-NPWD payment reconciliation

**Activity description**
- *Front-stage:* Anya pays the BCS its annual membership fee by BACS (commercial transaction, scheme↔producer). Separately, EA issues a quarterly invoice for the regulator-side producer fee — paid by BACS or cheque, with WorldPay used only for small producers. There is no consolidated payment view.
- *Backstage:* EA's finance flows through SSCL / SOP, not NPWD. Refunds — triggered by incorrect amounts, connection errors, or applicants paying as ABTOs before failing criteria — are manual. Of ~1,000 producer/BCS submissions, about 50 are manually reconciled each cycle. Anya has no visibility of any of this.

**Pain point**
Payment is fragmented across three channels (scheme commercial, EA invoice, WorldPay) and two systems (SSCL, NPWD) that don't talk to each other. NPWD fee tables are based on old fees that cannot be modified without a supplier change request, so producers routinely overpay or underpay and refunds run through manual SSCL processes. BCSs paying multiple regimes (batteries + packaging) in one transaction make it nearly impossible to separate the batteries portion. Incorrect payments are only visible in SSCL, not NPWD — regulators dual-screen between systems to answer any payment query. (Validated: AS-IS Stage 8 pain points; Stakeholder UR June 2026.)

---

## Cross-frame summary — the cumulative pain

| # | Stage | Producer feels | Regulator feels | The gap |
|---|---|---|---|---|
| 1 | Awareness | "What category am I?" | Nothing — no visibility | No interactive eligibility tool |
| 2 | Join BCS | "Which scheme is best?" | "Who joined this quarter?" | Off-system handoff |
| 3 | Setup | "I'm handing over the keys" | Form LIT 10397 in Excel tracker | No identity infrastructure |
| 4 | Data prep | "Three chemistries doesn't fit" | Sees what the scheme cleaned | Wrong-shape categories |
| 5 | Submission | "I don't know what was filed for me" | "One error = whole file" | Producer invisibility |
| 6 | Q1 lockdown | "Why is nothing moving?" | Manual Reg 66 cross-checks | Sequential bottleneck + grey IT |
| 7 | Reconciliation | "Am I actually compliant?" | "Is this lead-acid genuine?" | Scheme-aggregate obscures truth |
| 8 | Payment | "Two invoices, no view" | "50 reconciliations per cycle" | Three channels, two systems |

The single thread across frames 3–8 is that **the large producer is structurally invisible in their own compliance journey** — the scheme is the actor, the producer is the data source. Replacement service design needs to decide whether to preserve, reduce, or invert this invisibility.

---

## Related artefacts

- Master style: [STORYBOARD_STYLE.md](STORYBOARD_STYLE.md)
- Existing AS-IS storyboard (per-stage, multi-actor): same file, "STAGE PROMPTS" section
- Validated pain points (filterable): [AS-IS_epr_batteries_blueprint.html](AS-IS_epr_batteries_blueprint.html) — toggle "Validated only" pill
- Shared regulator capabilities: [../shared/capabilities.html](../shared/capabilities.html)
