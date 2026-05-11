# Discovery Insights — Summary

DEFRA Batteries EPR Discovery, April–June 2026.

Cross-cutting themes drawn from all research streams. Update this file as new insights land.

> See individual files below for raw notes. **Fact** = stated directly by interviewee. **Hypothesis** = inferred or implied.

---

## File index

| File | Stream | Focus |
|---|---|---|
| [REG-ea-producers-cs.md](REG-ea-producers-cs.md) | Regulatory / EA | Producer types, CS model, counts, risks |
| [REG-ea-abto-abe-treatment.md](REG-ea-abto-abe-treatment.md) | Regulatory / EA | ABTO/ABE approvals, Reg 66, BENs, enforcement |
| [REG-npwd-system-team.md](REG-npwd-system-team.md) | Regulatory / System | NPWD difficulties, essential capabilities, wishlist |
| [REG-ea-fire-prevention.md](REG-ea-fire-prevention.md) | Regulatory / EA | Battery fires, VRLA classification, permits, decommission |
| [REG-nrw-prores.md](REG-nrw-prores.md) | Regulatory / Devolved — Wales (NRW) | Proportionality over divergence; infrequent specialist use; RPD/PowerBI cautionary tale; informal cross-regulator support; grey IT signal |
| [REG-niea-batteries.md](REG-niea-batteries.md) | Regulatory / Devolved — Northern Ireland (NIEA) | NI as 2023/1542 pathfinder; chemistry-first data model as structural requirement; missing ABTO/ABE infrastructure; divergence risk; 5 newly surfaced needs |
| [DATA-battery-flow-2024.md](DATA-battery-flow-2024.md) | Market data / Quantitative | Base year 2024 UK battery flows by category: POM 500–565kt, waste 322kt, EV wave incoming, SLI dominates today, portable small tonnage high risk |
| [POL-registration-changes.md](POL-registration-changes.md) | Policy / Registration | How registration changes are made: 14-day BCS notification for large portable, 1-month direct for small; delegation via paper form LIT 10397 only |
| [POL-notice-of-liability.md](POL-notice-of-liability.md) | Policy / Enforcement | Notice of Liability is a packaging EPR mechanism only (PackUK-issued); batteries has no equivalent — non-compliance goes directly to regulatory prosecution |

---

## Cross-cutting themes

| Theme | Observation |
|---|---|
| Data lives in spreadsheets | EA staff manually maintain formulas and cross-checks that should be system functions. NPWD is a data store, not an analytical tool. |
| Thin regulations limit enforcement | Multiple interviewees flagged that the legal framework makes enforcement slow, costly and uncertain. Service design alone can't fix this — flag to policy. |
| Chemistry is becoming critical | Evidence notes, recycled content targets, EU alignment and fire risk all depend on chemistry-level data. NPWD doesn't capture it reliably. |
| CS are a structural dependency | Any replacement service must account for CS as intermediaries. If they become API integrators, the user-facing service design changes significantly. |
| OPSS boundary is unresolved | Industrial and automotive sit outside EA's remit. How data flows between EA and OPSS — and whether a future service spans both — is open. |
| Uneven markets | Both the CS market and the ABTO/ABE market have dominant players. Service design should avoid reinforcing monopoly. |
| NPWD bolt-on heritage | The system was built for packaging and adapted. That inheritance explains many of its current limitations — a batteries-specific replacement would be architecturally different from the ground up. |
| Fire risk is a growing operational reality | Battery fires in the waste system are a weekly occurrence. A future service needs to consider how data and guidance can reduce harm — not just track compliance. |
| Definitional ambiguity causes regulatory gaps | The portable/industrial boundary, VRLA classification, and category misuse all create enforcement problems that better service design (with clearer classification flows) could reduce. |
| NPWD decommission is a fixed constraint | Current system planned for decommission March 2028 — any replacement must be scoped against that timeline. |
| Infrequent specialist use is the norm outside England | Devolved regulators touch batteries sporadically against dominant packaging/WEEE workload. Muscle memory is lost between sessions. The successor system needs to work for users who come to it rarely and competently, not daily. |
| Analytics bolted on after the fact fails at scale | RPD/PowerBI is a cautionary tale: two systems for one task, no agreed source of truth, grey IT workarounds emerging in EA. The successor must embed analytics, not add them. |
| The formal support model doesn't match actual support behaviour | Devolved regulators rely on informal cross-agency calls (often Wales↔Scotland rather than EA-down) because EA is too large to navigate without a named contact. The successor system's support model must account for this. |
| PCS oversight is EA-only | Devolved regulators see only their own jurisdiction's data and have no PCS to oversee. Needs framed around compliance scheme data do not apply outside England — design must not assume they do. |
| Batteries enforcement goes directly to prosecution | There is no Notice of Liability or formal pre-prosecution notice stage in batteries EPR. A future service has no existing mechanism to extend for compliance nudging — it would need to be designed from scratch. Flag the absence of a warning stage to policy. |
| Delegation and access management are paper-only | Changing the approved/appropriate person requires a signed PDF (Form LIT 10397) sent by post or email — no in-system flow, no audit trail. A future service should treat this as a first-class capability, not a post-registration afterthought. |
| Large producers can't act directly on their own registration | BCS-routed producers depend entirely on their scheme to update NPWD. This is by design, but it creates a dependency on scheme responsiveness and leaves producers with no direct visibility or confirmation of changes. |
| Enforcement work lives outside NPWD | Investigation, prosecution-prep and site-visit evidence are paper-and-people trails that the system never captures. How the successor relates to that parallel trail is an open design question. |
| Chemistry-first is a structural requirement, not a mapping exercise | NI's modelling confirms that a like-for-like NPWD rebuild with portables/automotive/industrial as primary buckets cannot carry waste-side reporting under EU 2023/1542. This must be a data-model decision at design stage. Two-for-two with EA finding on chemistry criticality. |
| NI is the operational pathfinder and has no domestic waste infrastructure | The placement-on-market SI is live in NI from ~August 2026. Zero ABTOs and zero ABEs on the island of Ireland. Once export-for-disposal closes under EU rules, NI has no domestic route to issue chemistry-segregated evidence. |
| Public registers are not synchronised with NPWD | The producer register on .gov is a manually maintained file, not a live view of NPWD. This is a named operational pain point for NIEA — two sources of truth, manual reconciliation. |
| Producer base is broader than "battery companies" | In NI, battery producers include major retailers and medtech manufacturers producing battery-containing products at scale. The 1-tonne threshold under the new SI expands this further. Needs and journeys built around specialist producers will miss this population. |
| Knowledge moves between agencies; artefacts don't | The dominant cross-agency knowledge-transfer pattern is "great idea, I'll make my own" — an officer sees a peer's tracking sheet, builds their own version rather than adopting it. This is consistent across NI and Wales. |
