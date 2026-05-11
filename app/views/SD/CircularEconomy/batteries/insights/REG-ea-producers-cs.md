# Interview: EA — Producers and Compliance Schemes

DEFRA Batteries EPR Discovery, April–June 2026.
Stream: **Regulatory / EA**
Focus: battery producers and compliance schemes.

> **Fact** = stated directly by interviewee. **Hypothesis** = inferred or implied. Risks flagged ⚠️. Design questions flagged ❓. Actions flagged ☐.

---

## Battery producers

**Who is in scope**

A producer is obligated if: UK business presence AND first organisation in the UK supply chain to make batteries available for supply or sale.

Battery categories:
- **Portable**: under 4 kg, sealed, not designed exclusively for industrial or professional use
- **Industrial or automotive**: any size or weight, designed exclusively for industrial or professional uses (e.g. engine ignition, vehicle power source, industrial-scale energy storage)

**Small vs large producers**

| Type | Threshold | Fee | Reporting cadence | EA or OPSS? |
|---|---|---|---|---|
| Small portable | Under 1 tonne POM | Flat rate £30 p.a. | Annual | EA |
| Large portable | Over 1 tonne POM | Variable (up to ~£500 p.a. via BCS) | Annual (Q1 gate) | EA |
| Industrial & automotive | Any tonnage | No fees | Annual data only | OPSS |

- Industrial and automotive regulated by **OPSS**, not EA
- ☐ Confirm timelines of regulations with EA policy contact

**EA tasks by producer type**

*Small producers:* manage registrations and NPWD access; receive data submissions and payment; quality check data.

*Large producers:* ensure producers register via a scheme; receive and quality check data received via schemes; conduct producer audits; ensure producers are registered in the correct category.

*Industrial and automotive:* responsibility of OPSS — EA has no direct role.

**Compliance calendar**

- Dec–Feb: registration period
- May, Aug, Nov, Feb: quarterly checks
- Large producers submit in April; EA checks in May

☐ Reference: *Batteries data service levels 2026: Producer Responsibility Regulatory Services* (guidance document — obtain link)

**Risks**

- ⚠️ Obligations are not chemistry-specific — creates loopholes and enforcement gaps
- ⚠️ Freeriders — businesses that hide or don't register
- ⚠️ Producers register in the wrong category to reduce obligation (deliberate misclassification)
- ⚠️ Underreporting of POM data
- ⚠️ Lack of understanding of obligations, particularly among smaller producers
- ⚠️ No effective ability for EA to prosecute and punish those who seek to avoid obligations — enforcement described as going nowhere; not enough detailed regs and not enough resource

---

## Compliance Schemes

**How the model works**

- Large portable producers are legally required to join a compliance scheme (CS)
- CS acts as middleman: producers hand over money and transfer legal responsibility for their obligations
- CS purchases evidence notes from ABTOs/ABEs (proof of treatment/recycling) to demonstrate compliance on behalf of members
- Incentive: CS profit from the gap between what producers pay and what treatment costs — driving efficient recycling sourcing

**Market structure**

- 4 CS currently operating in UK (was 5 last year): **Battery Pack** (part of WasteCare Group), **Valpak**, **ERP UK**, **Recycling Lives**
- Private businesses — do not carry out recycling themselves
- EA generates ~£500K/year from CS fees: £100K existence fee + £650 per registered producer
- CS hold a de facto monopoly; evidence note prices are market-driven with no legal floor or ceiling
- Positive working relationship between CS and EA; CS are acutely aware of how essential they are

**NPWD submission**

- CS manage member data in their own systems, then submit via a uniform template on NPWD
- EA enforces against CS, not directly against individual producers

**CS jobs (as described)**

1. Ensure producers register
2. Receive and calculate data from each producer; report to EA quarterly
3. Quality check producer data
4. Act as knowledgeable consultant for producers
5. Calculate each producer's obligation
6. Purchase evidence from ABTOs/ABEs to meet producer obligations

EA's role: ensure CS carry out all these duties and behave within the regulations. Enforcement is against CS, not directly against producers.

**Counts (as stated)**

- ~1,000 active small producers
- ~600–625 large producers
- Not many small producers use a BCS — flat fee of £30 direct vs up to ~£500 p.a. via a scheme

**Risks**

- ⚠️ Underreporting of member data
- ⚠️ Template errors in NPWD — mistakes propagated at scale by CS
- ⚠️ CS ignoring regs that cost them money (e.g. Reg 33)
- ⚠️ Certain battery chemistries unprofitable to recycle — CS avoid them as evidence can't be shared across members, creating coverage gaps
- ⚠️ ABTO sends evidence to CS but the ABTO → CS → producer relationship is opaque to the regulator
- ⚠️ Regs are thin on enforcement action against CS
- ⚠️ CS have a monopoly — can charge producers high fees and offer ABTOs low prices for evidence

❓ If CS are the submission route for large producers, should the future service treat them as integration partners with API access rather than end-users of a GOV.UK form?
