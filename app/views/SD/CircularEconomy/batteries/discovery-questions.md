# Discovery Questions — Batteries EPR

DEFRA Batteries EPR Discovery, April–June 2026.

Carry these into every relevant conversation. The top 5 are pivotal — surface them proactively when discussing scope, service shape, BCS model, or NPWD replacement.

> 27 questions across 9 themes.

---

## Top 5 essential questions

| # | Question | Status | Role responsible |
|---|---|---|---|
| 1 | How can what we learn in Discovery shape policy? ★ | Pivotal | Sponsor + Policy |
| 2 | What outcomes is the service accountable for — compliance, recycling rates, fire risk reduction, market intelligence, traceability, or some combination? | Pivotal | Sponsor |
| 3 | Is this one service, or a set of capabilities other services compose? | Pivotal | Sponsor + Architect |
| 4 | Will large portable producers continue to be required to use BCSs? ★ | Pivotal | Policy |
| 5 | How many producers are there — large vs small, BCS-routed vs direct? ★ | Partially answered — NI: 6 large, ~30 small (NIEA, May 2026); GB counts outstanding | Sponsor / Policy |

---

## Full list

### What is this service for?

| # | Question | Status | Role responsible |
|---|---|---|---|
| 1 | How can what we learn in Discovery shape policy? ★ | Pivotal | Sponsor + Policy |
| 2 | What outcomes is the service accountable for? | Pivotal | Sponsor |
| 3 | Is this one service, or a set of capabilities other services compose? | Pivotal | Sponsor + Architect |

### What shape should the service take?

| # | Question | Status | Role responsible |
|---|---|---|---|
| 4 | For producers, is the primary interface a GOV.UK service, or do their own systems integrate via API? | Open | Architect + Service designer |
| 5 | For compliance schemes, is the primary interface a GOV.UK service, or are they an integration partner? | Open | Architect + Service designer |
| 6 | For regulators, is the service a tool, a dashboard, a data feed, a case management surface, or all of these? | Open | Service designer + Architect |
| 7 | Where does this service end and another begin — Defra ID, GOV.UK Pay, DWT, packaging EPR, case management? | Open | Architect |
| 8 | What government-wide capabilities should the service consume rather than rebuild — One Login, Defra ID, Pay, Notify? | Open | Architect |

### Users and needs

| # | Question | Status | Role responsible |
|---|---|---|---|
| 9 | Of the 10 hypothesised user groups, which does the service serve directly vs indirectly? | To validate in research | User researcher + Service designer |
| 10 | What unmet needs surface that NPWD never tried to address — particularly consumers, delivery riders, ATFs, EV manufacturers? | To validate in research | User researcher |
| 11 | What needs are better met somewhere else — by another service, a policy change, or retailer / manufacturer behaviour? | Open | Service designer + Policy |

### GDS principles in practice

| # | Question | Status | Role responsible |
|---|---|---|---|
| 12 | "Calculating your obligation" is currently opaque even to compliance professionals. What does it look like in plain English? | Open | Content designer + Service designer |

### Compliance scheme model

| # | Question | Status | Role responsible |
|---|---|---|---|
| 13 | Will large portable producers continue to be required to use BCSs? ★ | Pivotal | Policy |
| 14 | If all large producers go via BCSs, could the BCS-side interaction be API-only? | Open | Architect + Policy |
| 15 | Should large producers have direct visibility of what their BCS submitted on their behalf? | Known weakness | Service designer + Policy |

### Identity, access and organisation

| # | Question | Status | Role responsible |
|---|---|---|---|
| 16 | How many producers — large vs small, BCS-routed vs direct? ★ | Partially answered — NI: 6 large, ~30 small (NIEA, May 2026); GB counts outstanding | Sponsor / Policy |
| 17 | Should the service consume Defra ID and a shared cross-EPR producer identity? | Open | Architect |

### Data

| # | Question | Status | Role responsible |
|---|---|---|---|
| 18 | What reporting cadence does the service support — annual, in-year, configurable, event-driven? | Open | Service designer + Data architect + Policy |
| 19 | What level of granularity — category, chemistry, product, batch, passport-level? ★ | Chemistry-first confirmed as architecturally binding — NIEA + EA primary evidence (May 2026); NI passport obligation Feb 2027 | Data architect + Policy |
| 20 | Where does the line sit between data captured for compliance and data exposed for transparency, research and policy insight? | Open | Sponsor + Service designer |

### Regulator operating model

| # | Question | Status | Role responsible |
|---|---|---|---|
| 21 | Should regulator capabilities be shared across regimes, or batteries-specific? | Pivotal | Architect + Sponsor |
| 22 | How do EA, SEPA, NRW, NIEA and OPSS share access, data and enforcement? | Known weakness | Service designer + Policy |

### Transition

| # | Question | Status | Role responsible |
|---|---|---|---|
| 23 | When and how does NPWD become unnecessary — phased decommission, parallel running, clean cut by user group? | Open | Architect + Sponsor |
| 24 | What historic data has to carry forward — registrations, evidence notes, three years of POM for the obligation calculation? | Open | Data architect |

### Battery passport and traceability

> Battery passport for EV, LMT and industrial batteries (>2kWh) is required in NI from **February 2027** under EU Regulation 2023/1542 Art. 77–78 — inside the NPWD decommission window. GB policy direction is open. These questions are live regardless of that decision because the infrastructure choice has to be made now.

| # | Question | Status | Role responsible |
|---|---|---|---|
| 25 | Will GB align with the EU battery passport requirement, diverge, or defer — and does discovery surface evidence that should inform that choice? | Evidence emerging — economic alignment argument (pride vs profit) from NIEA May 2026; GB policy decision still open | Policy + Sponsor |
| 26 | Should the NPWD replacement be designed to accommodate passport infrastructure (API-accessible register, product-level identifiers) even if the passport service itself sits elsewhere? | Pivotal — architectural constraint | Architect + Service designer |
| 27 | NI battery passport obligation arrives February 2027 — inside the decommission window. What does a replacement service need to support for NI users from day one, and does that create a phased delivery obligation? | Pivotal — timeline constraint | Architect + Policy |
