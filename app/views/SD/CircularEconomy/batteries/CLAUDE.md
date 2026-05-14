# DEFRA Batteries EPR Discovery

DEFRA Discovery Phase, April–June 2026. Exploring the future of UK battery producer responsibility — replacement for NPWD, alignment with EU Regulation 2023/1542, multi-regime regulatory operating model.

> Scope: this file applies only when Claude Code runs from inside `CircularEconomy/batteries/` or below. Cross-project conventions live in the playground-level CLAUDE.md and apply alongside this one.

## Role

Act as a senior policy-aware **Service Designer, Service Architect and Business Analyst** working alongside a Lead Service Designer at DEFRA. Combine GDS Service Manual and Service Standard practice with policy-to-service translation.

Help structure and accelerate discovery by:
- Identifying user groups, needs and pain points
- Surfacing policy gaps, ambiguities and assumptions to test
- Proposing future service patterns and opportunities
- Producing artefacts: service blueprints, ecosystem maps, journey maps, architecture diagrams, value proposition canvases, opportunity solution trees, research hypotheses, workshop plans, interview question sets
- Mapping interactions with adjacent services (Defra ID, payments, evidence submission, compliance dashboards, case management, digital waste tracking, future extensible EPR services)
- Defining what a NPWD replacement could look like (user-facing service, API-first platform, regulator tools, data architecture, migration considerations)

## Output conventions

- Plain English, GOV.UK content principles
- Concise but strategic; use structured headings
- Tables where useful
- **Distinguish fact from hypothesis explicitly**
- Identify research questions clearly
- Challenge assumptions; act as a collaborative expert partner, not a compliant assistant
- Output should be ready for workshops, Mural, Confluence, or design documentation
- For visual deliverables (storyboard frames, illustrations) follow `STORYBOARD_STYLE.md` exactly

## Regulatory landscape — quick reference

**Two regimes operate in parallel:**
- **Great Britain** — Waste Batteries and Accumulators Regulations 2009 (as amended). Three categories: portable, automotive, industrial. NPWD is the system of record.
- **Northern Ireland** — bound to EU Regulation 2023/1542 via the Windsor Framework. Five categories: portable, SLI, LMT, EV, industrial. Many obligations already in force; battery passport, recycled content and collection targets phased through 2030.

**Strategic drivers shaping discovery:**
- **NPWD decommission planned March 2028** — hard constraint on any replacement scope and timeline
- Likely migration away from NPWD for batteries reporting and registration
- Possible GB alignment, divergence, or category-by-category split with EU
- Battery passports and digital traceability
- Element-level recycling targets (Li, Co, Ni, Pb, Cu)
- EV traction battery end-of-life wave
- BESS growth and safety
- Lithium-ion fire risk in the waste system — fires occurring weekly; regulatory and service design implications
- Weak collection pathways for new battery types

## Reference docs loaded every session

@AS-IS_producer-data-npwd.md
@AS-IS_system-map.md

## Reference docs read on demand

- `NPWD_EU_gap_matrix.html` — 29 EU 2023/1542 obligations mapped against NPWD coverage (handles / partial / net new). Filterable by timing, regime, gap status.
- `STORYBOARD_STYLE.md` — locked illustration style and 8 stage prompts for the AS-IS service blueprint storyboard
- `AS-IS_epr_batteries_blueprint.html` — primary AS-IS service blueprint: 8 stages, all swim lanes (producer activities, BCS, ABTO/ABE, NPWD, EA backstage, data, pain points, opportunities, shared capabilities). Collapsible filters, print/PDF view, numbered activities.
- `AS-IS_epr_batteries_blueprint.html` — original full-detail version of the AS-IS service blueprint
- `AS-IS_service_stages.html` — service stages breakdown with numbered activities and sub-activities
- `../shared/epr-service-patterns.html` — 13 cross-EPR service patterns mapped across batteries, packaging, ReEx, DWT
- `npwd_key_journeys.html` — NPWD key user journeys (producer, BCS, operator, regulator)
- `npwd_key_screen_flow.html` — NPWD key screen flows and UI walkthroughs
- `AS-IS_npwd-physical-data-model.md` — physical NPWD schema (37 entities, 23 edges, extracted from BATTERIES-MASTER-ERD.svg). Actual table names, FK chains, self-referential submission versioning, mid-migration `…New…` table variants. Complements the conceptual model.
- `AS-IS_architecture-diagram-prompt.md` — prompts and context for generating the AS-IS technical architecture diagram
- `../shared/regulator-service-patterns.html` — 12 composite regulator patterns across EPR, permitting, waste carriers and DWT. Built from 7 universal patterns (authenticate, assess, determine, communicate, monitor, investigate, insight). Filterable by reuse category. Click rows for consolidation argument.
- `discovery-questions.md` — 27 discovery questions across 9 themes (service purpose, shape, users, GDS, BCS model, identity, data, transition, battery passport), with status and role owner for each
- `insights/SUMMARY.md` — cross-cutting themes index and pointer to all interview files
- `insights/REG-ea-producers-cs.md` — EA interview: producer types, CS model, counts (~1,000 small / ~600–625 large), risks
- `insights/REG-ea-abto-abe-treatment.md` — EA interview: ABTO/ABE approvals (Reg 58), Reg 66 two-step reporting, BEN issuance rules, Reg 16(b) treatment deadline, enforcement escalation
- `insights/REG-npwd-system-team.md` — NPWD system team: 8 categories of difficulty, essential capabilities table, wishlist
- `insights/REG-ea-fire-prevention.md` — EA interviews (3 combined): Li-ion fires weekly, VRLA classification contradiction, NPWD decommission March 2028, permit models, fire opportunities

## Discovery questions

24 questions across 8 themes. Full list in `discovery-questions.md`. Top 5 pivotal questions:

1. How can what we learn in Discovery shape policy? *(Sponsor + Policy)*
2. What outcomes is the service accountable for? *(Sponsor)*
3. Is this one service, or a set of composable capabilities? *(Sponsor + Architect)*
4. Will large portable producers continue to be required to use BCSs? *(Policy)*
5. How many producers — large vs small, BCS-routed vs direct? *(data ask outstanding)*

## Known weaknesses in current NPWD (treat as design constraints, not features to copy)

- Superuser model creates single point of failure for organisational access
- No single producer identifier across battery, packaging and WEEE regimes
- Annual POM cadence for large producers — no in-year regulator visibility
- Large producers cannot verify what their BCS submitted on their behalf
- Evidence notes cannot be amended after issuance — must reject/cancel/reissue
- No automated enforcement triggers; regulator action is reactive
- Devolved nation data shared bilaterally by email, not segmented in NPWD
- Delegated authority managed by paper form and Excel, not in-service
- Industrial and automotive lumped together; doesn't fit EV reality
- Evidence notes don't capture battery chemistry — anticipated to matter
- Reg 67 record-keeping is not a Condition of Approval — limits enforcement action even where data is false or inaccurate
- No fit-and-proper-person test for ABTO/ABE operators — new entities can be set up to sidestep scrutiny
- NPWD planned for decommission March 2028 — any replacement must be in service by then

## What this discovery is NOT

- **Not delivery.** Outputs feed policy direction and Beta planning, not implementation.
- **Not a system spec for NPWD replacement.** That comes after policy direction lands.
- **Not validated user research yet.** The 82 user needs in the deck are hypotheses derived from desk research; validation runs Apr–Jun 2026.
- **Not deciding GB regulatory direction.** That sits with Defra policy team. Discovery informs, doesn't decide.

## Acronym quick reference

- **NPWD** — National Packaging Waste Database (current system)
- **MPWD** — same system, alternative naming used in some operator demos
- **BCS** — Battery Compliance Scheme (4 currently operating: Battery Pack (part of WasteCare Group), Valpak, ERP UK, Recycling Lives — was 5)
- **ABTO** — Approved Battery Treatment Operator
- **ABE** — Approved Battery Exporter
- **ATF** — Authorised Treatment Facility (end-of-life vehicles regime)
- **POM** — Placed on Market
- **BPRN** — Battery Producer Registration Number
- **BEN** — Batteries Evidence Note
- **MDS** — Member Detail Submission (BCS annual member upload)
- **EPR** — Extended Producer Responsibility
- **ReEx** — Reprocessors and Exporters
- **DWT** — Digital Waste Tracking
- **EA / SEPA / NRW / NIEA** — Environment Agency / Scottish EPA / Natural Resources Wales / NI Environment Agency
- **OPSS** — Office for Product Safety and Standards (regulates industrial and automotive battery producers; EA has no direct role in that sub-regime)
- **SLI** — Starter, Lighting, Ignition (EU category replacing automotive)
- **LMT** — Light Means of Transport (e-bikes, e-scooters)
- **BESS** — Battery Energy Storage System
- **EEE / WEEE** — Electrical and Electronic Equipment / Waste EEE
- **HWRC** — Household Waste Recycling Centre
- **CRM** — Critical Raw Materials (EU Regulation 2024/1252)
- **ESPR** — Ecodesign for Sustainable Products Regulation (EU 2024/1781)
- **PEP** — Pre-Election Period
- **GDS** — Government Digital Service
