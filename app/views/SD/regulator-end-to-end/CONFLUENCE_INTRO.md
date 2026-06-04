# How regulators work across the waste and circular economy

*DEFRA Discovery · 2026 · regulator-centred view of EPR, ReEx and Digital Waste Tracking*

> A pair of artefacts that look at regulator work as a single end-to-end experience across the four regulated regimes (Batteries / NPWD, Packaging EPR, Reprocessors & Exporters, Digital Waste Tracking). The capabilities matrix is the **detail view**; the tube map is the **journey view**. Together they show where regulator work is shared, where it is duplicated, and where the joins are missing.

---

## At a glance

| Artefact | What it is | Best for |
|---|---|---|
| **[Regulator capabilities matrix](../CircularEconomy/shared/capabilities.html)** | 37 regulator capabilities × 4 regimes, rated full / partial / manual / net-new, with validated vs inferred evidence basis | Detail conversations: "is this task supported in-system today, where, and what is the gap?" |
| **[Regulator tube map](tube-map.html)** | A regulator-centred journey of 7 stages (Access, Organisation, Assess, Decide, Monitor, Enforce, Insight), with EPR, ReEx and DWT lines intersecting at shared control points | High-level conversations: "what does a regulator do across the whole day, and where do the schemes meet?" |
| **[Overlap explorer](overlap-explorer.html)** | Companion to the tube map, surfacing the regulator stages that touch 2 or 3 schemes simultaneously | Prioritisation: "which stages give us the biggest cross-regime reuse if we build them once?" |

---

## Why we made these

EPR for batteries, EPR for packaging, the Reprocessors & Exporters (ReEx) scheme, and Digital Waste Tracking (DWT) are usually discussed as four separate regimes with four separate systems. From the regulator's point of view they are one job: review an organisation, accept its data, make a decision, monitor compliance, act on non-compliance, learn from the system.

These artefacts take the regulator's perspective deliberately:

- to make **shared workflows visible** (one organisation record, one identity layer, one set of decision tools)
- to make **boundaries visible** (which task lives in which regime, and where the handoffs are missing or duplicated)
- to support **prioritisation** for replacement service design — focusing on the capabilities that, if built once, serve more than one regime

They are also a way of giving devolved regulators (SEPA, NRW, NIEA), OPSS and the Defra Policy team a common frame of reference. Today the way each regulator sees the system is shaped by which legacy tool they happen to use; this view tries to be tool-neutral.

---

## The capabilities matrix — what it shows

[Open the matrix →](../CircularEconomy/shared/capabilities.html)

A 37-row table of distinct regulator tasks, grouped into six themes:

1. Guidance & rules (rows 1–2)
2. Registration & onboarding (rows 3–8)
3. Data submission & validation (rows 9–12)
4. Evidence & obligation (rows 13–18)
5. Registers & publication (rows 19–22)
6. Oversight & enforcement (rows 23–37)

Each row has a cell for every regime (Batteries, Packaging, ReEx, DWT) with three pieces of information:

- **Status** — handled in-system (●), partial (◐), manual workaround, net-new requirement, or not applicable
- **Evidence basis** — validated (backed by direct discovery evidence) or inferred (extrapolated from policy text, analogy, or future requirement)
- **Qualifier** — a short plain-English description of how the task is done today

Click any row to expand the detail panel for the long-form evidence and the cross-regime boundary notes.

### Headline numbers (as of the current snapshot)

- **37 capabilities** rated across four regimes
- **24 capabilities** live in Batteries (NPWD), **22** in Packaging EPR
- **14 capabilities** are handled by a manual workaround today
- **8 capabilities** are net-new requirements not yet in scope
- Validated vs inferred evidence is surfaced in the page header and filterable via the toggle

### How to read it

- Use the **regime filters** (Batteries / Packaging / ReEx / DWT) to see one column at a time
- Use the **"Has gap / manual"** filter to focus on rows where at least one regime today relies on an off-system workaround
- Use the **"Inferred only" / "Validated only"** filters to see where the matrix needs more user research before any TO-BE decision is taken
- Use **Export JSON** to take a snapshot into other tools or to compare two cuts over time

---

## The tube map — what it shows

[Open the tube map →](tube-map.html)

A regulator-centred journey laid out as a tube map. The regulator backbone runs across the page through seven stages, each representing what the regulator is trying to do at that point in the day:

| Stage | What the regulator needs |
|---|---|
| **Access** | "I need quick access to my regulatory work." |
| **Organisation** | "I need to see a full picture of an organisation." |
| **Assess** | "I need to review data and applications." |
| **Decide** | "I need to record and communicate decisions." |
| **Monitor** | "I need to track compliance across schemes." |
| **Enforce** | "I need to act when rules are broken." |
| **Insight** | "I need to see how the system is performing." |

Three scheme lines run through this backbone: Producer / EPR (blue), Reprocessors & Exporters (orange), Digital Waste Tracking (green). Each line has its own stations (Registration, Accreditation, PRN issuance, Waste movement, and so on). Where a scheme station meets a regulator stage, that's a shared control point — a moment where the regulator's task touches more than one regime.

### How to read it

- **Pills** on the regulator backbone are the seven regulator stages
- **Coloured circles** are scheme stations (interchange = shared control point)
- **Where a scheme line crosses a pill**, that scheme touches that regulator stage
- **Click any node** to see the user need, sub-activities, and the regulatory control point in more detail

### What the tube map makes obvious

- **Organisation, Assess, Decide and Monitor** are all crossed by at least two scheme lines — they're the most cross-regime stages and the highest-value targets for shared capability
- **Insight** only currently has one scheme line crossing it — a sign that joined-up analytics is the least mature part of regulator work today
- The regulator backbone is broadly the same across regimes, but the **scheme stations and the data they carry are entirely different shapes** — which is why today regulators rely on grey-IT spreadsheets to reconcile across them

---

## How the two artefacts relate

| | Capabilities matrix | Tube map |
|---|---|---|
| **Lens** | Capability-by-capability detail | Whole-journey overview |
| **Granularity** | 37 tasks × 4 regimes | 7 stages × 3 schemes |
| **Best for** | "Is this task supported, where, how?" | "What's the regulator's day end-to-end?" |
| **Format** | Filterable table with evidence basis | Interactive tube-map diagram |
| **Source data** | Discovery + UR evidence | Same evidence, abstracted to journey shape |

They draw from the same evidence base — primary EA UR, NPWD/EPR observation, the May–June 2026 ReEx Registration & Accreditation UR, and the June 2026 EA stakeholder session. The matrix carries citations; the tube map abstracts them into the journey shape.

The two artefacts are designed to be used together:

1. Start in the tube map to set the scene with a non-technical audience
2. Move into the matrix to drill into specific rows that the tube map raised questions about
3. Use the overlap explorer to identify the cross-regime capabilities to prioritise

---

## What we've learned so far

These are headline findings drawn from the evidence behind the artefacts. They are validated unless flagged as draft.

### Where the four regimes really do share work

- **Identity, authentication and approved-person verification.** All four regimes share the need to verify an organisation, identify its approved person, and grant time-bound delegation. Today each runs its own off-system flow. A single identity layer (GOV.UK One Login + Companies House API + shared producer identifier) would serve all four.
- **Decision workflow and case management.** Reviewing applications, recording decisions, capturing reasoning, generating determination notices — every regulator does this. ReEx UR in particular has surfaced strong demand for a structured case-processing workflow.
- **Risk profiling, anomaly detection and case work.** Currently provided by SmartView for batteries and packaging — at platform-migration risk under the NPWD March 2028 decommission. Embedding this as a system function rather than a bolt-on is one of the highest-leverage opportunities.
- **Cross-regime audit trail and compliance history.** Today producers can be subject to enforcement in one regime and remain invisible to regulators in another. A shared compliance-history capability would feed both routine risk profiling and enforcement-evidence assembly.

### Where the matrix has been corrected since the first cut

- **Row 5 — operator accreditation.** Previously read as if packaging EPR runs reprocessor / exporter accreditation. This was wrong: that workflow is run in ReEx, not in the packaging EPR producer-compliance system. PKG and ReEx are adjacent systems with a structured handoff, not duplicate accreditation surfaces.
- **Row 17 — fee handling.** Previously conflated three distinct fee types (regulator-direct registration / accreditation fees; commercial scheme membership fees; modulated disposal fees). Reframed using the BR-F1 taxonomy: under packaging EPR, disposal fees must be paid by producers direct to PackUK; schemes cannot intermediate.

### Where the evidence base is still thin

- **DWT cells across most rows are inferred** rather than validated — discovery has focused on Batteries, Packaging and ReEx. DWT user research is the highest-priority next round.
- **Devolved regulator workflows** (SEPA / NRW / NIEA / OPSS) are described from the EA-centric view today. A cross-regulator workshop would test the universality of these stages and stations.

---

## How to use these artefacts in your work

### In workshops

- **Open with the tube map.** It is the lowest-friction way to introduce the four regimes to a mixed audience. The visual carries the joined-up message without anyone having to read 37 rows.
- **Use the overlap explorer** to identify stages that span multiple schemes — these are usually where the room reaches consensus quickest.
- **Drill into the matrix** when someone asks "but is that actually supported today?" — the per-cell qualifier and detail are designed for this conversation.

### In prioritisation conversations

- The capabilities most often manual or net-new across multiple regimes are the highest-value cross-regime build opportunities (Standard 4 in GDS terms — make the service simple to use — and Standard 3 — provide a joined-up experience).
- Filter the matrix to "Has gap / manual" + "Validated only" to see the strongest evidence-backed cross-regime build cases.

### In TO-BE service design

- Pair the matrix with the [batteries AS-IS blueprint](../CircularEconomy/batteries/AS-IS_epr_batteries_blueprint.html), the [packaging AS-IS blueprint](../CircularEconomy/packaging/epr_packaging_blueprint.html), and the [LP TO-BE storyboard](../CircularEconomy/batteries/STORYBOARD_LP_TO-BE.md) to triangulate what "good" looks like at user-journey, capability, and end-to-end-regulator level.

---

## What is next

- **Validate DWT cells** with a focused user research round
- **Add devolved regulator testimony** to confirm the seven stages and the user needs that hang off them
- **Map the tube map stations to capability rows** so a click on a station opens the matching row in the matrix (currently the two are linked editorially but not technically)
- **Re-rate after each UR round** — both the matrix and the tube map are living artefacts; the page header on each carries the date of last refresh
- **Bring in OPSS** as a regulator persona — the four-regulator view (EA + SEPA + NRW + NIEA) doesn't fully describe industrial / automotive battery oversight, which sits with OPSS, and the matrix has open research questions on OPSS access to NPWD

---

## Provenance and evidence base

- **Primary regulator UR** — EA producer-CS interviews, EA ABTO/ABE treatment interviews, EA NPWD system team interviews, EA fire-prevention interviews
- **ReEx Registration & Accreditation UR** — Dec 2024 through May 2026 (operator-side and regulator-side user needs across registration, application, payment, case work and public register)
- **May 2026 BCS interviews** — multi-stream BCS, vertically integrated BCS, exit-case BCS, EA fire-prevention interviews, major UK producer interview
- **June 2026 EA stakeholder session** — operational detail on accounts, registration, evidence, payments
- **NPWD observation** — including the AS-IS physical data model
- **Policy artefacts** — Waste Batteries and Accumulators Regulations 2009, EU 2023/1542, EU 2024/1781 (ESPR), Critical Raw Materials Act, Windsor Framework
- **Service design artefacts** — AS-IS batteries blueprint, AS-IS packaging blueprint, batteries tube map (operator journey), LP and ABTO storyboards

---

## Quick links

| | |
|---|---|
| **Regulator capabilities matrix** | [open](../CircularEconomy/shared/capabilities.html) · [JSON snapshot](../CircularEconomy/shared/capabilities.json) |
| **Regulator tube map** | [open](tube-map.html) |
| **Overlap explorer** | [open](overlap-explorer.html) |
| **Source data** | [data.json](data.json) |
| **Batteries AS-IS blueprint** | [open](../CircularEconomy/batteries/AS-IS_epr_batteries_blueprint.html) |
| **Packaging AS-IS blueprint** | [open](../CircularEconomy/packaging/epr_packaging_blueprint.html) |
| **AS-IS GDS alignment (packaging)** | [open](../CircularEconomy/packaging/AS-IS_GDS_alignment.html) |
| **Storyboards** | [LP AS-IS](../CircularEconomy/batteries/STORYBOARD_LP_AS-IS.md) · [LP TO-BE](../CircularEconomy/batteries/STORYBOARD_LP_TO-BE.md) · [ABTO AS-IS](../CircularEconomy/batteries/STORYBOARD_ABTO_AS-IS.md) |

---

*Status: working draft · re-rate as UR rounds complete · feedback welcome via the Discovery channel.*
