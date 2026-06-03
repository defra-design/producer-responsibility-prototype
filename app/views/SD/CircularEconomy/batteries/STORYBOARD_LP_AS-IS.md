# Storyboard — Large Producer AS-IS journey
*EPR for Batteries · DEFRA Discovery 2026*

## About this artefact

**Purpose.** A scannable 8-frame narrative showing a Discovery audience what a real large portable battery producer experiences under the current service. Used in workshops and policy / service-team conversations to make the AS-IS pain points concrete and personal, anchored to validated UR evidence (May 2026 BCS + EA fire-prevention + producer interviews; June 2026 EA stakeholder session). Pairs with the [ABTO/ABE storyboard](STORYBOARD_ABTO_AS-IS.md) and the [AS-IS blueprint](AS-IS_epr_batteries_blueprint.html).

**Scenario.** Anya is a compliance manager at a battery distributor that has just crossed the 1-tonne portable threshold. Over a compliance year she has to: discover the obligation, choose and join a Battery Compliance Scheme (entirely off-system), hand over her data to the BCS, prepare quarterly POM data (sometimes from a warehouse whiteboard), watch invisibly while the BCS submits it to NPWD, wait through the Q1 lockdown gate, receive a scheme-aggregate compliance statement she cannot verify, and pay two separate fees (commercial scheme membership + regulator registration). She never gets her own NPWD view — the scheme is the actor, Anya is the data source.

**Cast.**
- **Anya** — protagonist; female compliance manager, late 30s, mixed South-Asian heritage. Recurs in frames 1, 3, 4, 6, 7, 8.
- **BCS account manager** — white man, early 40s, neat beard. Frame 2.
- **Warehouse colleague** — East-Asian man, 20s, hearing aid (visible disability). Frame 4.
- **Regulator approval officer** — Black woman, early 50s, close-cropped natural hair. Frame 5.
- **Scheme treasurer** — white man, 60s, reading glasses. Frame 8 (implied off-frame).

**Usage.** Paste the LOCKED STYLE RECIPE from [STORYBOARD_STYLE.md](STORYBOARD_STYLE.md) before each scene prompt below — the LOCKED STYLE is the master; the scene prompts here are deltas on top of it. Save generated images to `images/lp-pain-1.jpeg` through `images/lp-pain-8.jpeg`.

---

**Protagonist (recurring):** Anya — woman, late 30s, mixed South-Asian heritage, shoulder-length dark hair, smart-casual professional attire (navy blazer or knit jumper over collared shirt). Glasses optional but consistent. Expression generally focused; varies by frame to telegraph the pain. Appears in frames 1, 3, 4, 6, 7, 8.

**Supporting cast (diversity targets):** male BCS account manager (white, 40s, frame 2); warehouse colleague (East-Asian, 20s, hearing aid — disability representation, frame 4); regulator approval officer (Black, 50s, frame 5); scheme treasurer (white, 60s, reading glasses, frame 8).

---

## Frame 1 — "The threshold moment"

**Phase:** Stage 1 — Awareness

**Step title:** Crossing the 1-tonne line — discovering the large-producer obligation

**Image prompt**
```
Anya at a desk in a battery distributor's small office. She is looking at a printed annual sales summary in her hand — a simple table of tonnage figures — her expression a mix of concentration and dawning concern. A laptop on the desk shows a static GOV.UK guidance page, abstracted; no readable text. Beside the laptop, a printed page of dense regulatory text sits face-up. A potted plant and a window with diffuse spring light frame the desk. No interactive tools visible — only static documents and a screen that does not help. The artefact is the sales summary; the gap is the absence of a calculator or eligibility tool.
```

**Activity summary**
Anya checks her annual sales summary and realises the business has crossed the 1-tonne portable threshold. She reads "Waste batteries: producer responsibility" on GOV.UK and works out she must use a Battery Compliance Scheme — there is no direct route for large producers.

**Backstage activity**
Nothing happens in NPWD. The regulator has no view of a producer about to cross the threshold.

**Pain point**
No interactive eligibility tool. LMT, EV and BESS obligations are not signposted on GOV.UK. Anya self-classifies from policy text and decides to join a scheme with no comparison support. *(Validated: AS-IS Stage 1.)*

---

## Frame 2 — "Phoning round the schemes"

**Phase:** Stage 1 — Awareness

**Step title:** Choosing a Battery Compliance Scheme — entirely off-system

**Image prompt**
```
A male BCS account manager in his early 40s (white, neat beard, casual shirt) sits at a desk in a comfortable scheme office. He is on a phone headset, mid-conversation, with a printed member-application pack in front of him. A few generic brand pamphlets fan out on the desk. He is calm, professional, mid-pitch — the negotiation is commercial. The frame implies the producer is on the other end of the line, unseen. Soft daylight from a window. No screens that matter — the artefact is the printed application pack and the phone. The handoff is analogue.
```

**Activity summary**
Anya phones the four remaining UK Battery Compliance Schemes to compare offers. There is no comparison tool and no published price. She negotiates a commercial deal, signs a member agreement, and pays a scheme fee.

**Backstage activity**
NPWD has no record. The regulator only learns about Anya's BCS membership when the scheme's annual Member File submission arrives — potentially months later.

**Pain point**
BCS selection is entirely off-system. The handoff from unregulated to regulated status is invisible to the regulator and unsupported for the producer. *(Validated: AS-IS Stage 1.)*

---

## Frame 3 — "Handing over the keys"

**Phase:** Stages 2 & 3 — Account creation and Registration

**Step title:** BCS sets up the producer in NPWD — Anya has no account

**Image prompt**
```
Anya at her desk, sliding a small folder of printed documents across the desk toward the viewer — a Companies House certificate, a signed Word-form approved-person declaration with a wet-ink signature, and her sales summary. Her expression is mildly resigned: she is handing over data she cannot access herself. A laptop is open showing a generic email composition window (abstracted, no readable text). No NPWD on screen. Soft office light. The folder is the artefact — paper, not pixels.
```

**Activity summary**
Anya completes a Form LIT 10397 approved-person declaration, scans her Companies House certificate, and emails the pack to the BCS. The BCS sets up her record in their own systems and registers her in NPWD on her behalf. She gets a scheme portal login but no NPWD account.

**Backstage activity**
The BCS hand-keys her details into NPWD. The regulator stores her Companies House certificate as a manual attachment, not via a live API. Her approved-person form is filed in a regulator-side Excel delegation tracker. No audit trail.

**Pain point**
Anya has no NPWD account and cannot verify her own data. No GOV.UK One Login, no Companies House API, no cross-EPR identity. All three roles — super user, signatory, delegated authority — sit with the BCS. *(Validated: AS-IS Stages 2 and 3.)*

---

## Frame 4 — "The quarterly tally"

**Phase:** Stage 4 — POM reporting

**Step title:** Compiling POM data — chemistries that don't fit, sometimes on a whiteboard

**Image prompt**
```
Anya in a small warehouse storeroom, standing with a clipboard, looking at a whiteboard mounted on the wall. The whiteboard is divided into rough columns — handwritten tonnage tallies for the quarter, abstracted, with smudges and ticks. Beside her, a younger male East-Asian colleague in his 20s (visible hearing aid in his right ear, hi-vis vest over hoodie) is moving a pallet stacked with consumer battery multipacks. The artefact is the whiteboard — improvised, manual data capture. Pallets of boxed batteries behind them. Practical warehouse light from overhead fluorescents.
```

**Activity summary**
Anya gathers POM data from internal systems each quarter. Imports are sometimes tracked informally on a warehouse whiteboard. She flattens real chemistries (Li-ion, NiMH, Li-poly, alkaline) into NPWD's three permitted categories: lead-acid, NiCd, and "other".

**Backstage activity**
The BCS will later receive this data and front-load validation — chasing variances and narrating significant changes to speed regulator approval. Producer-side data hygiene stays invisible to the regulator.

**Pain point**
NPWD chemistry categories haven't changed in 18 years. There's no way to capture EV, LMT, SLI or the lithium chemistries that now dominate. The scheme absorbs the data-quality burden, so the regulator never sees the underlying mess. *(Validated: AS-IS Stage 4; May & June 2026 UR.)*

---

## Frame 5 — "The Excel goes in"

**Phase:** Stage 4 — POM reporting (regulator side)

**Step title:** BCS uploads the 9-tab MDS — one error and the whole file fails

**Image prompt**
```
A Black female regulator approval officer in her early 50s (close-cropped natural hair, plain dark cardigan, lanyard) at a desk in a regulator office, looking at a laptop screen with a faint frown. The screen shows an abstracted error report — a list of red flags against a tabular file, no readable text. A printed copy of an Excel template sits beside the keyboard with handwritten annotations. A mug of tea, half-drunk. The scene is quiet, focused, slightly weary — this is routine work. Soft office light through a venetian blind. The producer (Anya) is not in this frame: she is structurally invisible at this point.
```

**Activity summary**
The BCS uploads the Member Detail Submission — a 9-tab Excel workbook covering members, joiners, leavers, POM and waste data. Server-side validation runs automatically. One error in a 176-member file fails the entire submission. The BCS fixes the file offline and re-uploads the whole thing.

**Backstage activity**
The regulator reviews accepted MDS files. Approved member data applies overnight, not immediately. There is no per-member selective correction. Anya, the producer, sees none of this.

**Pain point**
Anya is structurally invisible — LPs cannot see or verify their POM data in NPWD. The MDS template is 11 years old. The Q1 gate then locks Q2/Q3/Q4 until Q1 is accepted. *(Validated: AS-IS Stage 4.)*

---

## Frame 6 — "The lockdown"

**Phase:** Stage 4 — POM reporting (waiting on regulator)

**Step title:** Waiting on Q1 acceptance — Q2, Q3, Q4 frozen behind it

**Image prompt**
```
Anya at her desk, looking at her laptop with crossed arms. The laptop screen shows a generic scheme portal — abstracted, with a tile or status row clearly in a "waiting" or pending state, no readable text. A wall calendar to one side has the current quarter visibly marked; the next two quarters are blank. Her expression is patient frustration — she has done her part and the system has gone quiet. A cooling cup of coffee beside the laptop. Soft afternoon light. The artefact is the calendar, indicating time passing while nothing moves.
```

**Activity summary**
Anya waits. Her data is with the BCS, the BCS's data is in NPWD, and the regulator is reviewing Q1 manually. She has no view of where her submission sits, no automated alert, no expected timeline.

**Backstage activity**
The regulator reviews Q1, exports to spreadsheet for Reg 66 cross-checks, and applies formulas by hand. SmartView (a separate plugin) supports risk profiling but doesn't notify anyone. A "Desktop Monitoring" Excel sits alongside NPWD as the de facto reconciliation tool.

**Pain point**
Sequential bottleneck — a stalled Q1 review delays a whole year of submissions. No in-year visibility for the producer. Reconciliation lives in grey IT outside NPWD. *(Validated: AS-IS Stages 4–5; June 2026 stakeholder UR confirms the Desktop Monitoring workbook is grey IT.)*

---

## Frame 7 — "The certificate I never see"

**Phase:** Stage 6 — Evidence & compliance

**Step title:** Evidence reconciliation happens at scheme level — producer has no compliance view

**Image prompt**
```
Anya at her desk on the phone, listening rather than speaking, expression carefully neutral. On the laptop in front of her: a generic scheme portal showing an abstracted obligation status — a single number or simple dial, no producer-level breakdown, no readable text. Beside the laptop: an envelope from her BCS, opened, with a printed scheme statement protruding — implying she is being told her position rather than seeing it directly. Soft side light. The artefact is the envelope; the scene is one of receiving information, not interrogating it.
```

**Activity summary**
The BCS reconciles BENs against the scheme's aggregate obligation. Anya receives an annual statement from the scheme telling her she's compliant. She cannot see her own contribution, the BENs raised against her tonnage, or any Certificate of Compliance in her name.

**Backstage activity**
ABTOs issue BENs to the scheme. The scheme accepts, rejects or transfers them. The regulator reconciles BCS submissions against ABTO Reg 66 data in a separate workbook, not NPWD. Carouseling — repeated issuance against the same physical batteries — is structurally possible. Lead-acid evidence dominates because it's cheaper than genuine collection.

**Pain point**
Obligation is a scheme aggregate only. Anya's "compliance" is whatever the scheme tells her it is. The lead-acid distortion (confirmed across all 4 BCS — ~3-4% of POM but ~23% of evidence) means cheap paper crowds out genuine recycling. *(Validated: AS-IS Stage 6; May 2026 cross-BCS UR.)*

---

## Frame 8 — "The payment maze"

**Phase:** Stage 8 — Cross-cutting (payments)

**Step title:** Paying scheme + regulator — two channels, no joined-up view

**Image prompt**
```
Anya at her desk, head slightly tilted as she compares two paper artefacts side by side: a scheme membership invoice (with a recognisable header, no readable text) and a regulator-issued payment letter / remittance advice (plain government-issued document). On her laptop screen: an abstracted online banking page in the background. A scheme treasurer figure is implied off-frame — a man in his 60s, reading glasses, white, briefly visible at a doorway holding a clipboard, just to suggest the commercial relationship. Anya's expression is methodical but unenthusiastic — this is admin, fragmented across multiple parties. Soft afternoon light. The artefacts are the two invoices; the gap is the absence of a single payment view.
```

**Activity summary**
Anya pays the BCS its annual membership fee by BACS (commercial, scheme↔producer). Separately, the regulator issues a quarterly invoice for the regulator-side producer fee, paid by BACS or cheque. WorldPay is only for small producers. There is no consolidated payment view.

**Backstage activity**
The regulator's finance flows through SSCL/SOP, not NPWD. Refunds — triggered by incorrect amounts, connection errors, or applicants paying as ABTOs before failing criteria — are manual. Of ~1,000 producer/BCS submissions per cycle, about 50 are manually reconciled.

**Pain point**
Payment is fragmented across three channels (scheme commercial, regulator invoice, WorldPay) and two systems (SSCL and NPWD) that don't talk to each other. NPWD fee tables are stale — they need a supplier change request to update. BCSs paying multiple regimes in one transaction make the batteries portion hard to isolate. *(Validated: AS-IS Stage 8; June 2026 stakeholder UR.)*

---

## Structural pain points underlying every frame

These don't sit in one frame — they shape Anya's whole year:

- **Obligation-timing flaw** — scheme obligation is based on 3-year POM *including the current year*, but discharge deadline is 31 January. Schemes (and therefore Anya's BCS) don't know the true target until partway into January, driving over-collection and stockpiling. WEEE and packaging use a historic period and avoid this. (Validated: May 2026 BCS exit-case interview.)
- **Workflow lockdown** — battery and packaging systems lock after a submission and require regulator approval before anything else can be done; producer corrections cannot be filed during the 28-day window if a prior submission is still being approved. (Validated: May 2026 BCS interviews.)
- **API demand is contested across schemes** — two of four BCS building bespoke systems want machine-to-machine integration; two prefer to export, eyeball and verify a file before it goes. The right framing is *support clean, low-friction ingestion (CSV at minimum, API ideally)* rather than a universal API mandate.
- **Three different EPR ingestion mechanisms** — XML for electricals, CSV for packaging, prescribed template for batteries. A multi-stream scheme has to write three integrations.
- **NPWD is being decommissioned March 2028** — Anya's compliance journey straddles a forced platform transition. The fourth scheme's view: whatever replaces NPWD must do everything NPWD does at least as well — NPWD itself isn't the problem.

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
