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

## EU Regulation 2023/1542 — key product obligations (extracted from recitals)

Source: OJ L 191, 28.7.2023. Consolidated version in force 31/07/2025. Applies in NI via Windsor Framework; potential GB alignment under active policy consideration.

### Battery category definitions (Recital 15)

| Category | Definition | Notes |
|---|---|---|
| **Portable** | <5kg, not SLI/LMT/EV/industrial | Includes toy-vehicle traction batteries (not LMT) |
| **SLI** | Starter, lighting, ignition — road vehicles | Replaces "automotive" under Directive 2006/66/EC |
| **LMT** | Light means of transport traction (e-bikes, e-scooters) | New category — not in 2006/66/EC |
| **EV** | Traction in road vehicles | New category — was "industrial" under 2006/66/EC |
| **Industrial** | Everything else >5kg not in above categories; includes BESS, rail/aviation/waterborne/off-road traction | Private/domestic energy storage (BESS) explicitly = industrial |

**Edge cases to design for:** toy-vehicle traction batteries = portable; batteries imported after preparation for re-use / repurposing / remanufacturing are treated as newly placed on market (compliance triggered again); DIY kit batteries = batteries for all purposes.

### Key product obligations by article area

| Obligation | Applies to | Timing (NI) | Service design implication |
|---|---|---|---|
| **Carbon footprint declaration** (Art. 7) | Rechargeable industrial >2 kWh, LMT, EV | EV: Feb 2025 · industrial: Feb 2026 · LMT: TBC | Net-new data field at registration / annual POM; no equivalent in current NPWD |
| **Carbon footprint performance class** (Art. 7) | As above | After declaration phase | Requires comparison infrastructure; not in NPWD |
| **Maximum carbon footprint threshold** (Art. 7) | As above | TBC via delegated act | Hard gate on market access — significant for producers |
| **Recycled content declaration** (Art. 8) | Industrial >2 kWh, SLI, LMT, EV — Co, Pb, Li, Ni | From 2025 onward | Disclosure obligation before mandatory targets kick in |
| **Recycled content mandatory targets — first** (Art. 8) | Co, Pb, Li, Ni in active materials | **2031** | Mandatory minimum share; battery manufacturing waste counts toward target |
| **Recycled content mandatory targets — increased** (Art. 8) | As above | **2036** | Higher minimums |
| **Performance and durability parameters** (Art. 10) | Portable (general use), rechargeable industrial, LMT | Aug 2024 (NI) | New data fields; NPWD has no equivalent |
| **EV battery durability** (Art. 10) | EV batteries | Information requirements only | Full durability via future Euro 7 Regulation, not this Reg |
| **Removability / replaceability** (Art. 11) | Portable in appliances: end-user removable · SLI/EV: independent professional removable | Jan 2025 (NI) | Implication for product design obligations; service needs to capture derogation status |
| **BESS safety** (Art. 12) | Stationary battery energy storage systems | Aug 2024 (NI) | **Currently not covered by any other Union law** — net-new regulatory area; safety test parameters required |
| **CE marking / declaration of conformity** (Arts. 19–20) | All batteries | Aug 2024 (NI) | Conformity assessment infrastructure; not in current NPWD model |
| **Labelling + QR code** (Art. 13) | All batteries | Feb 2027 (NI) | QR code must link to battery passport; capacity and hazardous substances on label |
| **Battery passport** (Art. 77–78) | Rechargeable industrial >2 kWh, LMT, EV | Feb 2027 (NI) | Digital product passport accessible via QR; read-only access for end-users and third parties |
| **State of health data access** (Art. 14) | BESS, LMT, EV batteries with BMS | Aug 2024 (NI) | Read-only SoH + expected lifetime for: residual value, re-use/repurposing prep, independent aggregators. Updated ≥ daily. |
| **Supply chain due diligence** (Arts. 48–52) | EV, industrial, LMT batteries | Aug 2025 (NI) | Requires documented sourcing policy for Co, Li, Ni, Pb, natural graphite |
| **Online marketplace obligations** (Art. 56) | Marketplace operators | Feb 2024 (NI) | Marketplaces liable for compliance; requires identification of non-compliant producers |
| **Element-level recycling targets** (Art. 71) | All waste batteries | Dec 2027 (NI) | Li, Co, Ni, Pb, Cu — extends beyond current NPWD evidence note model |

### Re-use, repurposing and second life (Recitals 16–17)

- **Re-use**: battery used again for same purpose by same or different user — NOT re-placed on market; original compliance stands.
- **Preparation for re-use / preparation for repurposing / repurposing / remanufacturing**: IS re-placed on market — full compliance with this Regulation required anew.
- **Remanufacturing**: restoration to ≥90% of original rated battery capacity — distinct from simple re-use; treated as placing on market.
- **Imported used batteries**: re-placed on market on entry to the Union regardless of prior compliance.

**Discovery implication:** the re-use vs repurposing distinction creates a new compliance trigger not in the current GB Regulations. Any NPWD replacement needs to capture second-life status and re-entry dates.

### BESS — specific design considerations

BESS (private/domestic) = industrial battery. BESS is currently the **only category not covered by any other Union law** for safety purposes (Recital 43). This Regulation is the sole safety framework. Safety test parameters required. State of health data access required daily. Implication: BESS producers need both product safety compliance AND ongoing data obligations — a dual-track obligation not currently modelled in NPWD.

## Reference docs loaded every session

@AS-IS_producer-data-npwd.md
@AS-IS_system-map.md

## Reference docs read on demand

- `insights/REG-eu-regulation-2023-1542.md` — EU Reg 2023/1542 obligations: 5-category structure, carbon footprint (Art. 7), recycled content (Art. 8), removability (Art. 11), BESS safety (Art. 12), battery passport (Arts. 13/77-78), SoH data access (Art. 14), supply chain due diligence (Arts. 48-52), element-level recycling (Art. 71), re-use vs repurposing (Recitals 16-17).
- `../shared/capabilities.html` — 37 regulator capabilities mapped across batteries (NPWD), packaging, ReEx and DWT, in 6 groups (guidance & rules, registration & onboarding, data submission & validation, evidence & obligation, registers & publication, oversight & enforcement). Shows what each system supports today, where gaps and manual workarounds sit. Filterable by regime and gap status.
- `STORYBOARD_STYLE.md` — locked illustration style and 8 stage prompts for the AS-IS service blueprint storyboard
- `AS-IS_epr_batteries_blueprint.html` — primary AS-IS service blueprint: 8 stages, all swim lanes (producer activities, BCS, ABTO/ABE, NPWD, EA backstage, data, pain points, opportunities, shared capabilities). Collapsible filters, print/PDF view, numbered activities.
- `AS-IS_epr_batteries_blueprint.html` — original full-detail version of the AS-IS service blueprint
- `AS-IS_service_stages.html` — service stages breakdown with numbered activities and sub-activities
- `../shared/service-patterns.html` — merged service patterns artefact, two tabs: (1) 13 EPR service composites across batteries/packaging/WEEE/future EPRs; (2) 12 regulator patterns across EPR, permitting, waste carriers and DWT built from 7 universal patterns (authenticate, assess, determine, communicate, monitor, investigate, insight). Filterable by reuse category; click rows for consolidation argument.
- `npwd_key_journeys.html` — NPWD key user journeys (producer, BCS, operator, regulator)
- `npwd_key_screen_flow.html` — NPWD key screen flows and UI walkthroughs
- `AS-IS_npwd-physical-data-model.md` — physical NPWD schema (37 entities, 23 edges, extracted from BATTERIES-MASTER-ERD.svg). Actual table names, FK chains, self-referential submission versioning, mid-migration `…New…` table variants. Complements the conceptual model.
- `AS-IS_architecture-diagram-prompt.md` — prompts and context for generating the AS-IS technical architecture diagram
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
