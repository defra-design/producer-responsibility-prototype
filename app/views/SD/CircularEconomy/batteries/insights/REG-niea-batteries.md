# Interview: NIEA — Producer Responsibility Team

DEFRA Batteries EPR Discovery, April–June 2026.
Stream: **Regulatory / Devolved — Northern Ireland (NIEA)**
Focus: NI operational reality under EU 2023/1542 pathfinder role, NPWD usage, chemistry-separation data model need, missing ABTO/ABE infrastructure, divergence risk.

> ~58-minute exploratory interview, transcript via Gemini, light review only. Quotes paraphrased and lightly cleaned for readability.

> **Fact** = stated directly by interviewee. **Hypothesis** = inferred or implied. Risks flagged ⚠️. Design questions flagged ❓. Actions flagged ☐.

---

## Participant and context

M sits in NIEA's Producer Responsibility team as the named officer for batteries and WEEE, with line manager D covering both streams. Background in science and laboratory work before moving into environmental and waste roles; joined NIEA approximately two years ago to fill a gap where batteries had been bolted onto a senior officer's remit alongside their main responsibilities. A new scientific officer post under M is being recruited, and M is about to undertake a substantial battery technologies training course.

M is a consequential interview: Northern Ireland is the first part of the UK to operationally meet the new regime. The placement-on-market Statutory Instrument implementing EU Regulation 2023/1542 is being laid this month and is enforceable from approximately August 2026.

D's single biggest ask was fed through M before the interview began (producer register auto-update — see section 5). Her direct perspective is a recommended follow-up.

---

## Headline finding

**Northern Ireland is the regulatory pathfinder by accident of geography — ahead on producer rules, structurally behind on waste infrastructure.**

Six large producers, approximately 30 small, all registered with GB compliance schemes. Zero approved battery treatment operators (ABTOs) and zero approved battery exporters (ABEs) on the island of Ireland. NI does the producer-side regulation but exports the waste-side problem to GB — a gap that widens sharply once EU 2023/1542 bites, because the regulation does not permit export for disposal, only export for recycling or reprocessing. The obvious fix — domestic ABTOs — is running into community opposition. NI sits a few months ahead of GB on the new placement-on-market regime and a long way behind on the waste infrastructure to handle it.

---

## How the system works in NI

NIEA registers producers active in Northern Ireland; the waste side is administered by compliance schemes based in Great Britain. All six large NI producers are registered with English or Scottish schemes, so the schemes' associated ABTOs and ABEs — all based in GB — do the actual treatment and evidence-issuing.

**The NI producer base is broader than the label implies.** It includes major retailers (battery producers by virtue of power-tool and electronics ranges), several medtech manufacturers, and organisations that are battery producers by accident of scale rather than because batteries are their primary business.

**The expected warehousing and HQ relocation surge into NI following the Windsor Framework did not materialise.** M and the team anticipated it; it has not happened at any meaningful scale.

**Lead-acid batteries** are currently handled by traditional scrap dealers extracting accessible base metals. A major waste treatment operator in England currently takes some batteries via a high-temperature treatment route, but that pathway closes for NI-origin batteries once EU rules apply — 2023/1542 permits export only for recycling or reprocessing, not for disposal.

**Transfrontier shipment (TFS) of EV packs is non-trivial in practice.** An intact EV battery pack M oversaw in a previous role required specialist packaging, discharge protection, and customs clearance processes that took months end-to-end. This is the lived reference point for NI's practical challenge.

---

## NPWD in practice

M's current NPWD interaction is, in his own words, fairly minimal — mostly adding new producers as they register. He expects that to step up sharply when the new SI lands, because the threshold between large and small producers drops from five tonnes to one, tipping many current small producers into the large category.

WEEE Online (a separate system) is currently his more active environment and is functioning as de facto training for the procedures he will be running on the battery side.

**PDF-only report outputs.** Reports come out of NPWD as PDFs, forcing an export-then-rebuild workflow. M has built a working spreadsheet to compress the raw battery categories into something usable, because the native output produces a great deal of repeated information across categories. The reporting pattern is two-mode: scheduled outputs to a regular cadence, and ad-hoc requests from senior leadership. Ad-hoc requests are usually answerable but involve hunting.

> *"Previously our battery categories looked like this and I hated it — so much repetition of data, impossible to read and useless. So I tried to combine it down so you could get something out of it."*
> — M, on the current NPWD report output

**Report navigation is error-prone.** M described pulling the wrong report (battery compliance scheme members rather than producers) and only realising once the numbers were obviously wrong.

**Onboarding remains paper-based.** A compliance scheme that needs access to act on behalf of a registered company currently sends in a Word file by email — the evolved version of a previously scanned hand-filled form.

---

## Pain points

**Producer register does not auto-update.** D flagged this as her single biggest ask. When producers register, they should appear in the published register automatically. Currently the .gov-hosted producer files are not synchronised with NPWD.

> *"It being automatically updated. As producers register they're added. It's as simple as that."*
> — D (line manager), on what they want from the new system

**No delegated user administration.** Authorised signatories cannot add their own users; every new account requires NIEA to process a paper form. M's suggestion: delegated admin at the organisation level with verification kept central.

**Reports are hard to find.** Search inside the system does not reliably surface report objects because their back-end naming does not consistently include the word "report," and they are scattered across the navigation tree rather than gathered in a single section. Practical workaround: remember where you last found it.

**No automated reminders or due-dates.** Producers are not prompted when uploads are coming up; regulators are not prompted when expected uploads are late.

**Naming conventions for reports are inconsistent.** Same finding as H (NRW interview). The workaround in both regulators is informal: build a personal index, learn where things live. This is now two-for-two across devolved regulators.

---

## The chemistry-separation problem

**This is the architecturally binding finding from the interview.**

The current NPWD data model groups batteries into broad categories — portable, automotive, industrial — with chemistry recorded as an attribute rather than as the primary axis. EU 2023/1542 reorganises waste-side reporting around chemistry: lithium-ion, nickel-cadmium, nickel-metal-hydride, lead-acid and others each become first-class categories in their own right.

M has already done the modelling work informally. He walked through a spreadsheet showing the categories he expects to need: a compressed set of chemistry-first buckets, with nickel-cadmium, portable lead-acid, mercury batteries and certain metal-hydride variants marked as candidates for retirement under the Annex I substance restrictions. Nickel-cadmium portables fall to the 0.2% cadmium limit. Lead in portables is banned outright. Mercury is essentially already gone from the consumer market.

**The implication for any NPWD replacement is structural, not cosmetic.** A like-for-like rebuild that keeps portable/automotive/industrial as primary buckets and chemistry as an attribute cannot support the waste-side reporting the regime now requires. Chemistry-first must be a data-model decision at the design stage, not a category mapping bolted on top later.

❓ How does the data model handle the transition for producers currently reporting in the old category structure — is there a migration period, and who owns the mapping?

---

## Divergence, alignment and the economic logic

M's view on whether GB will align with NI is essentially economic. He uses the USB-C mandate as the reference: a manufacturer could in principle produce EU-variant and non-EU-variant products, but once the EU market is the binding constraint, the cost of running split product lines exceeds the value of holding the line. His framing: "pride versus profit" — and profit wins.

His practical concern is not the GB policy position per se; it is the disorder of a three-nations-plus-one regime if alignment does not happen. He pointed to "not for EU" labelling already appearing on certain food products at NI retail, and the prospect of the same for electronics and battery-containing products — goods that legally cannot cross the Irish Sea in one direction or the other without additional handling.

> *"If we end up with a three-nations-plus-one kind of regime to deal with, I feel that's going to be difficult to navigate. We see it already with some food products — not-for-EU stickers. If we go the same route with electronics it just seems like something that moves a lot more."*
> — M, on the divergence scenario

---

## Enforcement and the evidence economy

Enforcement is mostly soft. The default pattern is rectify-or-lose-authorisation: a non-compliant ABTO cannot issue evidence until the issue is fixed, which is felt as lost income rather than a fine. Hard financial penalties do occur — M cited a recent packaging enforcement case resulting in a significant fine and recovery of unpaid obligations — but these are the exception rather than the standard tool.

Evidence revenue is a significant portion of ABTO income for some operators in NI, particularly specialist processors with dedicated infrastructure. M described visiting two sites in the week before the interview: a small-mixed-WEEE protocol operation (proportions pre-agreed because the inbound stream is mixed by definition) and a specialist processor. Sorting and picking lines for WEEE remain manual — a skilled activity rather than an automated one. Same finding as Wales.

---

## Hypotheses status

**Validated:**
- Chemistry-segregated reporting is the architecturally binding requirement; like-for-like NPWD replacement cannot carry it.
- Naming convention failure across reports is endemic; the workaround in both devolved regulators interviewed so far is informal personal indexing. Two-for-two.
- Evidence revenue is a meaningful share of ABTO income for some operators; the strongest examples are specialist processors.
- Northern Ireland is the 2023/1542 pathfinder by operational necessity, ahead of GB on placement-on-market rules from August 2026.

**Refined:**
- Cross-agency coordination is real but informal and tailored. M described seeing another agency's tracking sheet, recognising the idea, and rebuilding it himself for his context rather than adopting it whole. Knowledge moves; artefacts don't.
- The producer base is broader than the regulator-group needs assume. "Battery producers" in NI includes major retailers and medtech firms producing battery-containing products at scale, not specialist battery companies. The 1-tonne threshold under the new SI widens this further.

**Refuted:**
- Assumption that NI would attract significant warehousing or HQ relocation post-Windsor Framework: M expected it, the team expected it, and it has not happened at any meaningful scale.

**Newly surfaced:**
- The missing-ABTO problem. Once 2023/1542 closes the export-for-disposal route, NI has no domestic infrastructure to issue evidence on chemistry-separated waste batteries. Community opposition is the named obstacle to building it.
- Producer register auto-update (D's ask). A direct join between NPWD and the public .gov register; currently a manual file-update exercise.
- Delegated organisation-level user administration with central verification. Currently every new user is a paper-trail exercise for NIEA staff.
- Automated upload reminders and visible due-dates as a built-in feature rather than spreadsheet-tracked.

---

## Newly surfaced needs

| # | As a… | I need… | So that… |
|---|---|---|---|
| N1 | NIEA officer | the public producer register to update automatically when a producer registers | I don't have to maintain two parallel sources of truth |
| N2 | compliance scheme acting on behalf of a producer | to add and remove my own organisation's users with central verification | I'm not bottlenecked on regulator processing of paper forms |
| N3 | regulator producing ad-hoc reports for senior leadership | a single dedicated reports section with consistent naming | I can find what I need without retracing the journey I happened to take last time |
| N4 | regulator overseeing producer compliance | automated upload reminders and visible due-dates on submissions | overdue items surface themselves rather than relying on manual tracking sheets |
| N5 | system designer | chemistry as a first-class category rather than an attribute | waste-side reporting under 2023/1542 doesn't require category mapping on top of an unsuitable data model |

---

## Unknowns and follow-up actions

☐ **M to send through his grey-IT artefacts** — the personal spreadsheets and tracking-sheet hacks built to compensate for what NPWD does not do. These are functional requirements in disguise and should be treated as primary evidence.

☐ **Second interview with M** once there are prototype designs to test, particularly around the chemistry-first data model and the reports area.

☐ **Scoping conversation with a suitable NI waste operator** — one with the foothold and scrap-handling infrastructure to potentially set up a waste transfer station configured to sort batteries by chemistry for export. Worth a separate stakeholder conversation.

☐ **Direct interview with D** — she fed the producer-register auto-update question pre-interview and is the line manager carrying both WEEE and batteries. Her view at a slightly different vantage point would round out what we have from M.

☐ **Policy timeline question** — how does the placement-on-market SI being live in NI from August 2026 interact with the NPWD replacement timeline? If the SI is enforceable before the new system is in place, NIEA will be running the new regime on the old data model for some period of months. Raise with the programme policy lead.

---

## Threads to test in remaining regulator interviews

1. Does the missing-operator problem (no domestic ABTOs/ABEs) have any equivalent in SEPA's territory — or does Scotland have adequate treatment coverage?
2. Does the two-for-two naming-conventions finding hold for SEPA and EA — is informal personal indexing universal across all four agencies?
3. How does EA's chemistry-category modelling compare to what M has built informally? Has EA already mapped the transition?
4. Does the "great idea, I'll make my own" knowledge-transfer pattern hold across all agencies — or is it specific to how NI operates as a small team with limited cross-agency bandwidth?
