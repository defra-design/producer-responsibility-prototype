# Storyboard — Large Producer AS-IS journey
*EPR for Batteries · DEFRA Discovery 2026*

## About this artefact

**Purpose.** An 8-frame view of what a large portable battery producer experiences under the current service. For workshops and policy / service conversations. Anchored to validated UR (May 2026 BCS + EA fire-prevention + producer interviews; June 2026 EA stakeholder session). Pairs with the [ABTO/ABE storyboard](STORYBOARD_ABTO_AS-IS.md) and the [AS-IS blueprint](AS-IS_epr_batteries_blueprint.html).

**Scenario.** Anya, a compliance manager at a battery distributor, has just crossed the 1-tonne portable threshold. Over the year she joins a BCS off-system, hands her data over, prepares quarterly POM (sometimes from a warehouse whiteboard), waits through the Q1 lockdown, gets a scheme-aggregate compliance statement she can't verify, and pays two separate fees. The scheme is the actor; Anya is the data source.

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
Anya spots that her sales have crossed the 1-tonne portable threshold. GOV.UK guidance says large producers must join a BCS — no direct route.

**Backstage activity**
Nothing in NPWD. The regulator has no view of a producer crossing the threshold.

**Pain point**
No interactive eligibility tool. LMT, EV and BESS obligations aren't signposted on GOV.UK. Anya self-classifies from policy text. *(Validated: AS-IS Stage 1.)*

---

## Frame 2 — "Phoning round the schemes"

**Phase:** Stage 1 — Awareness

**Step title:** Choosing a Battery Compliance Scheme — entirely off-system

**Image prompt**
```
A male BCS account manager in his early 40s (white, neat beard, casual shirt) sits at a desk in a comfortable scheme office. He is on a phone headset, mid-conversation, with a printed member-application pack in front of him. A few generic brand pamphlets fan out on the desk. He is calm, professional, mid-pitch — the negotiation is commercial. The frame implies the producer is on the other end of the line, unseen. Soft daylight from a window. No screens that matter — the artefact is the printed application pack and the phone. The handoff is analogue.
```

**Activity summary**
Anya phones the four remaining UK BCS to compare offers. No comparison tool, no published prices. She signs a member agreement and pays a scheme fee.

**Backstage activity**
NPWD has no record. The regulator only learns of Anya's BCS membership at the next annual Member File submission — months later.

**Pain point**
Scheme selection happens entirely off-system. The handoff from unregulated to regulated is invisible to the regulator and unsupported for the producer. *(Validated: AS-IS Stage 1.)*

---

## Frame 3 — "Handing over the keys"

**Phase:** Stages 2 & 3 — Account creation and Registration

**Step title:** BCS sets up the producer in NPWD — Anya has no account

**Image prompt**
```
Anya at her desk, sliding a small folder of printed documents across the desk toward the viewer — a Companies House certificate, a signed Word-form approved-person declaration with a wet-ink signature, and her sales summary. Her expression is mildly resigned: she is handing over data she cannot access herself. A laptop is open showing a generic email composition window (abstracted, no readable text). No NPWD on screen. Soft office light. The folder is the artefact — paper, not pixels.
```

**Activity summary**
Anya emails the BCS a signed Form LIT 10397 approved-person declaration and a scanned Companies House certificate. The BCS registers her in NPWD. She gets a scheme portal login, no NPWD account.

**Backstage activity**
The BCS hand-keys her details into NPWD. The certificate is stored as a manual attachment, not via API. The approved-person form sits in an Excel delegation tracker. No audit trail.

**Pain point**
Anya has no NPWD account and can't verify her own data. No One Login, no Companies House API, no cross-EPR identity. Super user, signatory and delegated authority all sit with the BCS. *(Validated: AS-IS Stages 2 and 3.)*

---

## Frame 4 — "The quarterly tally"

**Phase:** Stage 4 — POM reporting

**Step title:** Compiling POM data — chemistries that don't fit, sometimes on a whiteboard

**Image prompt**
```
Anya in a small warehouse storeroom, standing with a clipboard, looking at a whiteboard mounted on the wall. The whiteboard is divided into rough columns — handwritten tonnage tallies for the quarter, abstracted, with smudges and ticks. Beside her, a younger male East-Asian colleague in his 20s (visible hearing aid in his right ear, hi-vis vest over hoodie) is moving a pallet stacked with consumer battery multipacks. The artefact is the whiteboard — improvised, manual data capture. Pallets of boxed batteries behind them. Practical warehouse light from overhead fluorescents.
```

**Activity summary**
Anya compiles quarterly POM data — sometimes from a warehouse whiteboard. She pre-formats it to the BCS's required shape, which mirrors NPWD's 2013 MDS template: lead-acid, NiCd, "other". Li-ion, NiMH, Li-poly and alkaline all collapse into "other" before the data leaves her desk.

**Backstage activity**
The BCS front-loads validation, then pastes the figures into the MDS. Producer-side data hygiene and the chemistry-detail loss are invisible to the regulator.

**Pain point**
NPWD's chemistry categories haven't changed in 18 years — no place for EV, LMT, SLI or the lithium chemistries that now dominate. The MDS pushes the constraint upstream. *(Validated: AS-IS Stage 4; May & June 2026 UR — "technically it's two chemistries and everything else gets chucked in other.")*

---

## Frame 5 — "The Excel goes in"

**Phase:** Stage 4 — POM reporting (regulator side)

**Step title:** BCS uploads the 9-tab MDS — one error and the whole file fails

**Image prompt**
```
A Black female regulator approval officer in her early 50s (close-cropped natural hair, plain dark cardigan, lanyard) at a desk in a regulator office, looking at a laptop screen with a faint frown. The screen shows an abstracted error report — a list of red flags against a tabular file, no readable text. A printed copy of an Excel template sits beside the keyboard with handwritten annotations. A mug of tea, half-drunk. The scene is quiet, focused, slightly weary — this is routine work. Soft office light through a venetian blind. The producer (Anya) is not in this frame: she is structurally invisible at this point.
```

**Activity summary**
Around 31 October the BCS uploads the annual MDS — a 2013 9-tab Excel covering members, joiners, leavers and headline POM/waste figures. One error in a 176-member file fails the whole upload. The BCS fixes it offline and re-uploads. (The producer's quarterly POM flows on a separate cadence — next frame.)

**Backstage activity**
The regulator reviews accepted MDS files. Approved data applies overnight. No per-member selective correction. Anya sees none of this.

**Pain point**
LPs are structurally invisible — no view of MDS or quarterly POM. The MDS template is 13 years old. One error fails the whole file. *(Validated: AS-IS Stage 4.)*

---

## Frame 6 — "The lockdown"

**Phase:** Stage 4 — POM reporting (waiting on regulator)

**Step title:** Waiting on Q1 acceptance — Q2, Q3, Q4 frozen behind it

**Image prompt**
```
Anya at her desk, looking at her laptop with crossed arms. The laptop screen shows a generic scheme portal — abstracted, with a tile or status row clearly in a "waiting" or pending state, no readable text. A wall calendar to one side has the current quarter visibly marked; the next two quarters are blank. Her expression is patient frustration — she has done her part and the system has gone quiet. A cooling cup of coffee beside the laptop. Soft afternoon light. The artefact is the calendar, indicating time passing while nothing moves.
```

**Activity summary**
Anya waits. Her Q1 POM is with the BCS, in NPWD, under manual regulator review. Q2–Q4 are locked until Q1 is accepted. No alert, no expected timeline.

**Backstage activity**
The regulator exports Q1 data, applies Reg 66 cross-check formulas by hand, and tracks results in a "Desktop Monitoring" Excel sitting alongside NPWD. SmartView (a separate plugin) supports risk profiling but doesn't notify.

**Pain point**
A stalled Q1 delays the whole year. No in-year visibility for the producer. Reconciliation lives in grey IT. *(Validated: AS-IS Stages 4–5; June 2026 stakeholder UR.)*

---

## Frame 7 — "The certificate I never see"

**Phase:** Stage 6 — Evidence & compliance

**Step title:** Evidence reconciliation happens at scheme level — producer has no compliance view

**Image prompt**
```
Anya at her desk on the phone, listening rather than speaking, expression carefully neutral. On the laptop in front of her: a generic scheme portal showing an abstracted obligation status — a single number or simple dial, no producer-level breakdown, no readable text. Beside the laptop: an envelope from her BCS, opened, with a printed scheme statement protruding — implying she is being told her position rather than seeing it directly. Soft side light. The artefact is the envelope; the scene is one of receiving information, not interrogating it.
```

**Activity summary**
The BCS reconciles BENs against the scheme's aggregate obligation. Anya gets an annual statement saying she's compliant. She can't see her contribution, the BENs raised against her tonnage, or any Certificate of Compliance in her name.

**Backstage activity**
ABTOs issue BENs to the scheme; the scheme accepts, rejects or transfers. The regulator reconciles BCS submissions against ABTO Reg 66 data in a separate workbook. Carouseling is structurally possible. Lead-acid evidence dominates because it's cheaper than collection.

**Pain point**
Compliance is whatever the scheme tells Anya it is. Lead-acid distortion (all 4 BCS — ~3–4% of POM, ~23% of evidence) means cheap paper crowds out genuine recycling. *(Validated: AS-IS Stage 6; May 2026 cross-BCS UR.)*

---

## Frame 8 — "The payment maze"

**Phase:** Stage 8 — Cross-cutting (payments)

**Step title:** Paying scheme + regulator — two channels, no joined-up view

**Image prompt**
```
Anya at her desk, head slightly tilted as she compares two paper artefacts side by side: a scheme membership invoice (with a recognisable header, no readable text) and a regulator-issued payment letter / remittance advice (plain government-issued document). On her laptop screen: an abstracted online banking page in the background. A scheme treasurer figure is implied off-frame — a man in his 60s, reading glasses, white, briefly visible at a doorway holding a clipboard, just to suggest the commercial relationship. Anya's expression is methodical but unenthusiastic — this is admin, fragmented across multiple parties. Soft afternoon light. The artefacts are the two invoices; the gap is the absence of a single payment view.
```

**Activity summary**
Anya pays the BCS membership fee by BACS (commercial). Separately, the regulator invoices her quarterly for the registration fee, paid by BACS or cheque. WorldPay is small-producer-only. No consolidated view.

**Backstage activity**
Regulator finance flows through SSCL/SOP, not NPWD. Refunds (wrong amounts, connection errors, failed ABTO applications) are manual. Of ~1,000 producer/BCS submissions per cycle, ~50 are manually reconciled.

**Pain point**
Three channels (scheme, regulator invoice, WorldPay), two systems (SSCL + NPWD), no integration. NPWD fee tables are stale — supplier change request needed to update them. Multi-regime BCS payments make the batteries portion hard to isolate *(inferred)*. *(Validated: AS-IS Stage 8; June 2026 stakeholder UR.)*

---

## Structural pain points underlying every frame

Cross-cutting issues that shape Anya's whole year:

- **Obligation-timing flaw** — scheme obligation uses 3-year POM *including* the current year, but discharge deadline is 31 January. The target isn't known until partway into January, driving over-collection and stockpiling. WEEE and packaging use a historic period and avoid this. *(May 2026 BCS exit interview.)*
- **Workflow lockdown** — submissions lock the system until regulator approval. Producer corrections can't be filed during the 28-day window. *(May 2026 BCS interviews.)*
- **Split API demand** — two of four BCS want machine-to-machine integration; two prefer export-then-eyeball. Framing: *clean, low-friction ingestion (CSV minimum, API ideal)*, not universal API mandate.
- **Three EPR ingestion formats** — XML (electricals), CSV (packaging), prescribed template (batteries). Multi-stream schemes write three integrations.
- **NPWD decommission March 2028** — Anya's journey straddles a forced platform transition. Scheme view: a replacement must match NPWD as a floor — NPWD itself isn't the problem.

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

Across frames 3–8, **the large producer is structurally invisible in their own compliance journey** — the scheme is the actor, the producer the data source. Replacement service design must decide whether to preserve, reduce or invert this.

---

## Related artefacts

- Master style: [STORYBOARD_STYLE.md](STORYBOARD_STYLE.md)
- Existing AS-IS storyboard (per-stage, multi-actor): same file, "STAGE PROMPTS" section
- Validated pain points (filterable): [AS-IS_epr_batteries_blueprint.html](AS-IS_epr_batteries_blueprint.html) — toggle "Validated only" pill
- Shared regulator capabilities: [../shared/capabilities.html](../shared/capabilities.html)
