# Storyboard — Small Producer AS-IS journey
*EPR for Batteries · DEFRA Discovery 2026*

## About this artefact

**Purpose.** An 8-frame view of what a small portable battery producer experiences under the current service. Surfaces the consultant-as-DP gap, the kg/tonne validation gap, the reactive SP-to-LP threshold catch, returning-user friction, and cross-EPR identity fragmentation. Anchored to validated UR (June 2026 EA stakeholder session). Pairs with the [LP storyboard](STORYBOARD_LP_AS-IS.md), the [ABTO/ABE storyboard](STORYBOARD_ABTO_AS-IS.md) and the [AS-IS blueprint](AS-IS_epr_batteries_blueprint.html).

**Scenario.** Sam runs a small electronics import business — consumer products with batteries in the box, plus a few own-brand AA / AAA multipacks. Well below the 1-tonne portable / £1m turnover thresholds. Most of the actual NPWD work is done by his consultant Priya as Delegated Person: she registers him, submits his POM from a spreadsheet he emails her, and holds the structured client record. The next year she's blocked by a static PIN posted to *Sam's* address. His packaging EPR and WEEE obligations sit in separate systems with separate identities. Sam is the named registrant on every record; the regulator never sees Priya doing the work.

**Cast.**
- **Sam** — named registrant; white man, mid-50s, owner-operator of a small electronics importer. Glasses, casual shirt or jumper, neat home-office or back-office desk. Recurs in frames 1, 3 (on call), 4 (off-frame), 6 (left half), 7 (handing over the PIN), 8.
- **Priya** — Sam's regulatory consultant and Delegated Person; mixed-heritage woman, 30s, wheelchair user (visible disability), neat home-office with houseplants and a Companies House certificate framed on the wall. The actual NPWD user across the journey — appears in frames 2, 3, 4, 6 (right half), 7.
- **Regulator officer** — South-Asian man, early 40s, glasses, smart-casual. Frame 5 — running the annual SP-to-LP threshold report.
- **Sam's daughter / warehouse colleague** — white woman, mid-20s, helps with operations. Frame 4 (background, with Sam off-frame entirely or implied).

**Usage.** Paste the LOCKED STYLE RECIPE from [STORYBOARD_STYLE.md](STORYBOARD_STYLE.md) before each scene prompt below — the LOCKED STYLE is the master; the scene prompts here are deltas on top of it. Save generated images to `images/sp-pain-1.jpeg` through `images/sp-pain-8.jpeg`.

---

**Protagonist (named registrant):** Sam — man, mid-50s, white, owner-operator of a small electronics import business. Glasses, casual button-down shirt or knit jumper. Slightly weary, methodical, the look of someone who would rather be doing the job than the paperwork. Appears as the *named* user on every record, but only physically present in frames 1, 3 (on a call), 6 (left half), 7 (handing over the paper PIN) and 8.

**Actual NPWD user (recurring):** Priya — Sam's regulatory consultant and Delegated Person; mixed-heritage woman, 30s, wheelchair user (visible disability), neat home-office with houseplants and a Companies House certificate framed on the wall. Two monitors and a client whiteboard listing initials of dozens of small producers she also represents. The person actually clicking through NPWD in frames 2, 3, 4, 6 (right half) and 7.

**Supporting cast (diversity targets):** regulator officer (South-Asian man, 40s, frame 5); Sam's daughter / warehouse colleague (white woman, 20s, frame 4 background).

---

## Frame 1 — "Am I a producer at all?"

**Phase:** Stage 1 — Awareness

**Step title:** Reading the regs and trying to work out whether they apply

**Image prompt**
```
Sam at a desk in a small back-office attached to a warehouse — a window behind him giving a glimpse of shelves stacked with boxed electronics. He is reading a printed copy of GOV.UK guidance with a furrowed brow, a yellow highlighter in his hand. A laptop is open showing an abstracted GOV.UK guidance page (no readable text). To one side: an accounting summary, an invoice from a battery supplier, and a notepad with handwritten "am I in scope?" scribbled at the top with question marks. Practical office light. The artefact is the highlighter and the printed guidance — the decision is being made on paper, not in a tool.
```

**Activity summary**
Sam reads "Waste batteries: producer responsibility" on GOV.UK. He tries to work out whether the consumer electronics he imports — most with batteries in the box — make him a battery producer. The threshold language confuses him: portable vs industrial, packaging vs product, weight vs unit count.

**Backstage activity**
Nothing in NPWD. No view of a small importer trying to work out scope. No audit trail of his reasoning, no signposting.

**Pain point**
No interactive eligibility tool. Threshold definitions buried in regulatory text. Many SPs don't realise they're producers at all — or realise years late. *(Validated: AS-IS Stage 1.)*

---

## Frame 2 — "Calling Priya"

**Phase:** Stage 2 — Account creation

**Step title:** Bringing in a regulatory consultant to act as Delegated Person

**Image prompt**
```
Sam at his desk on a video call with Priya, his regulatory consultant — a mixed-heritage woman in her 30s, professional attire, visible as a wheelchair user (visible disability), in a small home office with a plant and a Companies House certificate framed on the wall behind her. The video-call window is the focal element. Sam has a faint look of relief — handing it over. A printed Form LIT 10397 sits on the desk beside him, partially completed. Soft office light. The artefact is the video call — Sam is delegating the complexity to someone who does this for a living.
```

**Activity summary**
Sam calls Priya — she already runs his packaging EPR and WEEE compliance. She agrees to act as DP for batteries too. They complete Form LIT 10397 (paper/Word), Priya signs, and post it to the regulator.

**Backstage activity**
The regulator files the form in an Excel delegation tracker and configures Sam's NPWD account to recognise Priya. That she's the DP for dozens of other small producers is captured nowhere.

**Pain point**
The consultant-as-DP relationship is invisible to the regulator. No permission model captures the consultant-producer link. A small consultancy shadow-administers a large fraction of the SP population with no concentration-risk visibility. *(Validated: June 2026 EA stakeholder session.)*

---

## Frame 3 — "Priya at the wizard, Sam on the phone"

**Phase:** Stage 3 — Registration

**Step title:** The DP completes the 4-step NPWD wizard on the producer's behalf

**Image prompt**
```
Split focus: in the foreground, Priya at her home-office desk, mixed-heritage woman in her 30s, wheelchair user, two monitors visible. Her left monitor shows an abstracted NPWD registration wizard at step 3 of 4 — a stepped progress indicator and a clean form field area, no readable text. Her right monitor shows a small video-call thumbnail of Sam in his warehouse office. A WorldPay-style payment widget is open on the left monitor. A whiteboard behind her lists initials of dozens of small-producer clients (no readable text), implying she runs many in parallel. In the call thumbnail, Sam (white man, mid-50s, glasses) reads numbers off a printed accounting summary. The artefact is the second monitor — the registration is being typed in by a consultant the regulator has never met.
```

**Activity summary**
Priya completes the 4-step NPWD wizard on Sam's behalf — company, contact, address, signatory. Sam reads numbers off his accounts over a video call. Priya types them in, takes his card details into WorldPay over the call, pays the £30. The registration auto-approves on submission.

**Backstage activity**
No regulator action. NPWD records "Sam" as the user — no field for the DP's identity. Companies House data uploaded as a PDF attachment, not checked via API. Self-asserted tonnage taken at face value. Priya logs the work in her own client system; NPWD has no view of it.

**Pain point**
No upfront validation, and the audit trail is wrong: the system records Sam, the actual user is Priya. Auto-approval means a misclassified producer (large pretending to be small, or industrial entering as portable) gets in undetected — and the consultant-concentration risk behind the SP register stays invisible. *(Validated: June 2026 EA stakeholder session.)*

---

## Frame 4 — "Priya submits, Sam never sees the screen"

**Phase:** Stage 4 — POM reporting

**Step title:** The DP enters POM data from a spreadsheet the producer emailed her

**Image prompt**
```
Priya at her home-office desk, two monitors visible. Her left monitor shows an abstracted NPWD POM submission form — three labelled rows visible as input boxes (no readable text), with a single tonnage input field beside each. Her right monitor shows an email inbox with a spreadsheet attachment open in a preview pane (no readable text) — the source data Sam sent her. A small calculator app is visible in the corner of the left monitor. Priya's expression is task-focused — she is doing the kg-to-tonne conversion herself. On a wall behind her, a printed client whiteboard implies she is doing the same job for many other small producers this week. Soft daylight. Sam does not appear in this frame — the work has moved away from him entirely.

In the deep background, a separate small inset (treat as a "meanwhile…" panel — softer focus, lower saturation): Sam's daughter (white woman, mid-20s, casual jumper) doing physical inventory on a tablet at a warehouse rack — the actual source of the underlying numbers. Sam himself is absent.
```

**Activity summary**
Sam emails Priya his annual POM spreadsheet, compiled from accounts and his daughter's warehouse inventory. Priya does the kg → tonne conversion, types three chemistry totals into NPWD — lead-acid, NiCd, "other" (Li-ion, NiMH, alkaline all lumped) — and submits under Sam's name. Sam never sees the screen.

**Backstage activity**
NPWD accepts the figures with no plausibility check. A typo (15 t when 0.0015 t was meant) sails through. The "appropriate person" field shows Sam; the system has no way to tell whether the submitter is the signatory or a consultant. The data lands in next year's UK collection-rate calculation as if Sam checked it.

**Pain point**
The missing plausibility check is worst when the submitter *isn't* the person who knows the business. Unit confusion, "other" as a 90%-of-volume bucket, and identity ambiguity at submission compound: the regulator can't tell if anyone who saw the shelves sense-checked the figure. *(Validated: AS-IS Stage 4; June 2026 EA stakeholder session.)*

---

## Frame 5 — "The annual catch-up nobody asked for"

**Phase:** Stages 2 & 7 — Account creation (threshold change) / Oversight

**Step title:** The regulator's annual SP-to-LP threshold report — reactive, manual, late

**Image prompt**
```
A regulator officer — South-Asian man, early 40s, glasses, smart-casual — at a desk in a regulator office, looking at a laptop screen with a tabular report. The report is abstracted — clearly a list with names and numbers, no readable text, with a few rows highlighted as if they have crossed a threshold. Beside the laptop, a paper letter is being drafted — a printed letterhead and a small stack of envelopes ready to post. His expression is calm but the scene telegraphs that this is one-off work he does once a year. Soft office light through a venetian blind. The artefact is the report and the envelopes — the catch-up is paper and after-the-fact.
```

**Activity summary**
Once a year the regulator runs a report listing SPs who appear to have crossed the 1-tonne portable threshold (also flags chemistry shifts). Sam's name appears — he had a big year. The regulator drafts a letter telling him he's now an LP and must join a BCS within 14 days.

**Backstage activity**
The only detection mechanism is this annual report. No automated alert when submitted tonnage crosses 1 tonne. By the time it runs, Sam has been the wrong producer type for months — compliance position unclear.

**Pain point**
SP-to-LP conversion is reactive — one annual report, no real-time alerts. Producers can spend months as the wrong type before being told. The transition compliance gap is undefined. *(Validated: June 2026 EA stakeholder session.)*

---

## Frame 6 — "Two filing systems, neither the regulator's"

**Phase:** Stage 7 — Oversight (record-keeping)

**Step title:** Reg 67 records exist twice over — in Sam's cabinet and in Priya's client system — neither visible to the regulator

**Image prompt**
```
A split-scene frame composed as two parallel halves with the same warm afternoon light.

LEFT HALF: Sam beside a small filing cabinet in his warehouse back-office, putting an envelope into a labelled folder. The envelope contains an A4 printout — clearly a copy of a submission and a payment receipt (no readable text). On the cabinet drawer, a yellow sticky note reads nothing legible but implies "keep for 4 years". A printer sits on top of the cabinet, recently used. His laptop on the desk in the background shows an email inbox — abstracted, with no readable text. Personal, paper-and-email.

RIGHT HALF: Priya at her home-office desk, her left monitor showing an abstracted structured client-record system — a tabbed client folder with a "Sam" tab visible (no readable text), neat fields for registration, POM, payments, correspondence. Her right monitor shows the same NPWD submission for reference. A small printed Companies House certificate is filed alongside a digital folder icon. Structured, in-system, complete — but in *her* system.

Between the two halves, a thin neutral gap — visually telegraphing that nothing connects them, and the regulator can see neither.
```

**Activity summary**
Sam keeps personal copies in his email and a paper filing cabinet. Priya keeps a parallel structured set in her client system, used across all her producers. Neither set lives in NPWD. Sam doesn't know what format the regulator wants; Priya knows hers is better than the regulator's — but the regulator can see neither.

**Backstage activity**
Reg 67 isn't a Condition of Approval. The regulator can't mandate format or audit content. Records remain personal — to the producer *and* to the consultant they pay. If a question arises, the regulator must request from both, and neither is obliged to disclose the other.

**Pain point**
Records *do* exist — twice over, in two third-party systems the regulator can see neither. Reg 67 isn't enforced; no format defined, no retention policy system-backed. The split also hides the consultant: the regulator may never know Priya's system is the operational source of truth across dozens of SPs. *(Validated: AS-IS Stage 7.)*

---

## Frame 7 — "The credential goes to the wrong person"

**Phase:** Stage 7 — Annual renewal

**Step title:** Priya tries to log back in next year — the static PIN is posted to Sam

**Image prompt**
```
A two-part frame separated by a thin gap, both halves under soft morning light.

LEFT HALF: Priya at her home-office desk, laptop showing an abstracted NPWD sign-in page (no readable text), a small modal visible with what implies a "PIN incorrect / contact helpdesk" message. A second tab shows an open call to a helpdesk number, abstracted. Her expression is patient but resigned — this happens every year, with every client. Her client whiteboard in the background shows multiple producer initials with small dots beside several of them, implying she is mid-renewal for many at once.

RIGHT HALF: a week later — Sam in his warehouse back-office, opening a paper envelope with a regulator letterhead (no readable text). Inside, a printed static 6-digit PIN slip. Sam looks faintly amused and slightly annoyed — he has no use for this credential and now needs to scan it and email it to Priya so she can carry on. A scanner sits on the desk beside him, lid up.

The two halves visually telegraph the wrong-person problem: the work is at Priya's desk; the credential lands at Sam's.
```

**Activity summary**
Priya returns to NPWD a year later for Sam's renewal. The static 6-digit PIN has expired (or she has dozens and can't keep them straight). No One Login, no MFA, no DP-level credential. She calls the helpdesk; a new PIN is posted to *Sam's* registered address. A week later he scans it and emails it to her. Only then can she resume.

**Backstage activity**
NPWD's identity model assumes one user = one producer. No concept of a DP login or a persistent DP-to-producer link in the credential model. PIN reset runs on paper, addressed to the registrant. The annual cadence makes it worse: Priya hits this for every client every year.

**Pain point**
The single-PIN model breaks the DP relationship — the credential goes to the wrong person. Annual cadence × static PIN × no One Login × no DP identity = a paper-and-email loop stalling every renewal by a week. The system isn't designed for the user who actually uses it. *(Validated: AS-IS Stage 2; June 2026 EA stakeholder session.)*

---

## Frame 8 — "Three regimes, three identities, three fees"

**Phase:** Stage 8 — Cross-cutting (cross-EPR identity)

**Step title:** Same producer, three siloed obligations

**Image prompt**
```
Sam at his desk, his laptop showing three browser tabs open in clear visual separation — abstracted as three coloured panel headers in a stacked tab strip, no readable text, but clearly representing batteries, packaging EPR and WEEE. On the desk: three separate paper letters from three regulator routes, each with a different masthead, each requiring a separate response. A small stack of three card-payment receipts is visible — one is the £30 WorldPay receipt from frame 3. Sam's expression is patient frustration — three of everything, for the same business. Soft afternoon light.
```

**Activity summary**
Sam has obligations across batteries, packaging EPR and WEEE. Each regime: own portal, login, fee, form, deadline. Three fees, three data sets, three identities. Priya holds it together because Sam can't.

**Backstage activity**
No cross-EPR identity. The regulator sees Sam in three systems but doesn't link the records. Data provided in one regime can't be reused in another.

**Pain point**
Three sets of credentials, three fees, three sets of validation rules. No reuse of data already provided. The same regulator population, fragmented across three regulatory surfaces. *(Validated: AS-IS Stage 8.)*

---

## Structural pain points underlying every frame

Cross-cutting issues that shape Sam's whole year:

- **SPs are the broad base of the producer population** — thousands of small individual obligations with a large collective footprint. The system treats each as a one-off; the consultant industry has filled the gap.
- **No upfront validation anywhere** — Companies House isn't API-checked at account creation; tonnage isn't sanity-checked at POM; chemistry mix isn't cross-referenced against product range. Misclassification and free-riding enter at the front door.
- **SP-to-LP threshold is the system's blindest spot** — one annual report is the only catch mechanism. Producers can spend months as the wrong type.
- **SP POM data feeds UK collection / recycling targets, not any scheme's obligation** — so the data carries weight but no enforcement. Data-quality friction is easy to ignore.
- **No GOV.UK One Login** — static PINs and paper resets work fine for daily users, badly for annual ones. SPs are by definition annual users.
- **Cross-EPR fragmentation hits SPs hardest** — LPs afford specialist teams; SPs pay consultants. Three regimes × annual fees × consultant retainer is a meaningful drag.
- **NPWD decommission March 2028** — Sam's journey straddles a forced platform transition. SPs are the group least likely to find out in time.

---

## Cross-frame summary — the cumulative pain

| # | Stage | Who's actually doing it | What Sam feels | What the regulator sees | The gap |
|---|---|---|---|---|---|
| 1 | Awareness | Sam | "Am I a producer?" | Nothing — no visibility | No eligibility tool |
| 2 | Setup | Sam + Priya | "I need a consultant" | DP form on file | Consultant-as-DP invisible |
| 3 | Register | **Priya** (Sam on a call) | "Priya's handling it" | "Sam" as the user | Audit trail names the wrong user |
| 4 | POM | **Priya** (from Sam's spreadsheet) | "Priya knows my numbers" | "Sam" submitted, no plausibility check | No identity at submission · no validation |
| 5 | Threshold | Regulator officer | "Wait — am I now LP?" | Annual report catches it | Reactive SP-to-LP catch |
| 6 | Records | Sam **and** Priya, in parallel | "I keep copies in case" | Nothing structured in NPWD | Records exist twice, neither in-system |
| 7 | Renewal | **Priya**, blocked by paper PIN to Sam | "Why is this letter for me?" | One identity per producer, paper PIN reissued | Credential goes to the wrong person |
| 8 | Cross-regime | Priya holds it together | "Three sets of credentials" | Three siloed records | No cross-EPR identity |

Across the SP journey, **the smallest producers carry disproportionate friction, and most of the NPWD work is done by a consultant the regulator can't see**. The system is designed for BCS and daily users; SPs are the broad base, with a hidden consultancy tier between them and the regulator. Replacement service design must decide whether to lift the SP experience — by recognising the DP relationship in the identity model — or accept the invisible consultancy layer as the system's real user.

---

## Related artefacts

- **Companion storyboards (same compliance year, different actors):**
  - [Large Producer AS-IS](STORYBOARD_LP_AS-IS.md) and [LP TO-BE](STORYBOARD_LP_TO-BE.md)
  - [ABTO / ABE AS-IS](STORYBOARD_ABTO_AS-IS.md)
- **Master style:** [STORYBOARD_STYLE.md](STORYBOARD_STYLE.md)
- **Validated pain points (filterable):** [AS-IS_epr_batteries_blueprint.html](AS-IS_epr_batteries_blueprint.html) — toggle "Validated only" pill
- **Stakeholder UR June 2026 source:** [insights/stakeholder-call-opportunities.md](insights/stakeholder-call-opportunities.md)
- **Shared regulator capabilities:** [../shared/capabilities.html](../shared/capabilities.html)

*Status: draft v1 — to be revisited as new SP-focused UR surfaces.*
