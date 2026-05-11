# Interview: NRW — Producer Responsibility Team

DEFRA Batteries EPR Discovery, April–June 2026.
Stream: **Regulatory / Devolved — Wales (NRW)**
Focus: NRW operational reality, NPWD usage, devolved data access, RPD cautionary tale, risk picture.

> 65-minute exploratory conversation, orientation-first, not run against formal discussion guide. Transcript via Gemini, light review only. Quotes paraphrased and lightly cleaned for readability.

> **Fact** = stated directly by interviewee. **Hypothesis** = inferred or implied. Risks flagged ⚠️. Design questions flagged ❓. Actions flagged ☐.

---

## Participant and context

H sits in NRW's Producer Responsibility (ProRes) team — a four-person unit covering packaging, WEEE and batteries, with batteries running well below a third of the workload. Currently in a policy-facing role on the reform side; before that on the regulatory side of producer responsibility; prior to that a long stretch in waste permitting, including battery sites.

The team is described as **temporary**, contingent on Welsh Government funding to deliver the reforms. The wider regulatory function (REG) is too stretched with BAU to absorb the reform work. H is a consequential interview: she sits closest to the day-to-day operational reality of regulating the UK regime in a small devolved nation, where **proportionality and capacity dominate every other variable**.

---

## Headline finding

**Wales is shaped by proportionality, not by policy divergence.**

The regulations are UK-wide; what differs is capacity. A four-person team, batteries as a small share of ProRes work, no producer compliance scheme based in Wales, three ABTOs and one or two ABEs, approximately four large producers and approximately 30 small. That shape — not devolution per se — explains the infrequent, ad-hoc interaction with NPWD, the reliance on informal cross-agency support (more often Scotland than EA), and the sense that batteries are a complex specialism the team rebuilds from scratch each time they touch it.

---

## How the system works in Wales

**Regulatory scope is geographic, not consumption-based.** NRW regulates Welsh-located activity. A producer importing into England is regulated by the EA even if the batteries end up used or recycled in Wales. The four agencies share intel; legal scope is strictly geographic.

**Welsh estate (as described):**
- 3 ABTOs, 1 ABE (second exporter accreditation in flight at time of interview)
- ~4 large producers (one technically registered to an English address — treated as anomalous)
- ~30 small producers paying £30 to register; none of that money flows to NRW — it goes to running NPWD
- No Welsh compliance scheme — NRW does not look at PCS data on NPWD, only Welsh data; PCS oversight sits entirely with EA

**Geographic concentration matters.** All ABTOs and ABEs are in South Wales. One team accreditation officer is based in North Wales (Manchester commute, four-hour drive each way) — site visits are an overnight job. Mid-Wales is sparse; permitted waste installations cluster on the M4 corridor and along North Wales.

**Cross-border flows are real.** Welsh waste regularly goes east into England. South Wales vapes are trucked to Scotland for reprocessing because no Welsh operator currently treats lithium-ion.

---

## The evidence and obligation system — as described

Producers offset POM tonnage by purchasing battery evidence from accredited ABTOs (or ABEs for exports). Market is supply-and-demand: ABTOs issue evidence proportional to tonnage processed, sell into a market of producer obligations intermediated by compliance schemes. Targets are UK-wide.

⚠️ **Once the I&A target is met, demand for evidence collapses for the rest of the year.** H's local ABTO last year issued evidence in Q1 only, then had nothing to sell into for nine months.

> *"It does even after six years still fully beuse me — but it's because we don't have a compliance scheme. There's only so much we deal with on the evidence side."*

**Hypothesis:** The evidence calculation remains opaque even to experienced devolved regulators because the specialist knowledge is concentrated in EA and accessed elsewhere only on demand. H pointed to EA as the right people to walk through evidence mechanics. This is itself a finding about knowledge concentration.

❓ How should a successor system surface calculation logic and evidence mechanics to devolved regulators who interact with it infrequently and have no PCS to oversee?

---

## NPWD: how it is actually used in NRW

**Use is patterned and infrequent.** Quarterly returns are the floor. Around them: ad-hoc tasks — assessing a new ABE application, running a report when Welsh Government asks for one, the annual small-producer registration check (common failure mode: bounced emails to dead addresses). For long stretches the team does not open NPWD.

> *"We can only see Welsh data — so we can't see English, Scottish, etcetera."*

**Specific frictions named, unprompted:**
- ⚠️ Adding a new overseas export site to a battery exporter accreditation mid-year is non-obvious — took real effort across multiple agencies to figure out
- ⚠️ Report titles do not describe what the report does — picking the right one is itself a task
- ⚠️ No helpline; Solution 7 are the architects, contactable only if the system is down
- ⚠️ The de facto support model is informal calls between regulators — H goes to SEPA more often than EA because EA is large enough that finding the right named person is friction
- ⚠️ **Infrequent use compounds all frictions** — muscle memory built last quarter is gone by the next

☐ Test whether this infrequent-specialist-use pattern holds for SEPA and DAERA in subsequent interviews.

---

## Regulation as evidence-gathering

A meaningful share of NRW ProRes work is **investigative rather than administrative**, and almost none of it lives in NPWD.

At time of interview the team's officers were inside a "massive investigation" into packaging compliance schemes — fraudulent evidence claims, two accreditations cancelled in the preceding 48 hours, more under examination. H was direct: *"all the investigation stuff around prosecution"* — building evidence packs that support later legal action. That work relies on retained records held by operators, officer field notes, site-visit observations, and cross-team referrals. **NPWD does not capture this and is not designed to.**

**Site visits matter even when rare.** H and a colleague visited the new battery exporter the week before the interview because the application could not be assessed without seeing the site. The ABTO that *"just sorts and separates"* is recognisably anomalous in the data and confirmed as anomalous on the ground.

**Permitting is the foundation.** ABTO and ABE accreditations are addenda to existing waste permits, not freestanding instruments. NRW Waste Ops regulates the permitted-site estate day-to-day. Boots on the ground for batteries depends substantially on the permitting team flagging things across to ProRes, in both directions.

**The intelligence network is largely informal and cross-boundary.** The four agencies share intel; Waste Ops and ProRes pass things back and forth inside NRW. H goes to SEPA when she needs NPWD help because EA is large enough that finding the right named person is friction.

❓ How should a successor system relate to the parallel paper-and-people evidence trail that underpins enforcement? NPWD captures tonnage-and-evidence compliance; the work that actually lands cases lives outside it.

---

## RPD / PowerBI — the cautionary tale

**Strongest reaction in the whole conversation.** Carries a direct read-across to any NPWD successor.

RPD (the new packaging system) was built on a design decision to keep data analysis outside the system, with PowerBI bolted on as the analytics layer. The result:
- Users flip between two systems for a single task
- Reports take a long time to run; used to time out
- Some reports do not return what their titles imply
- No agreed single source of truth
- Trained users (H and colleagues have all done PowerBI training) still don't know what they're doing in it

> *"Oh my god, I hate it. I absolutely absolutely hate it. I've done PowerBI training. I don't know what the hell I'm doing."*

**Working theory:** the design pattern that works at NRW's data scale fails at England's — England has hundreds of times the producer count. EA teams have responded by building their own grey IT to extract raw data and analyse it outside the official toolchain.

⚠️ **The pattern to avoid is not 'PowerBI is bad' — it is 'analytics bolted on after the fact is bad'**, particularly where data volumes vary by an order of magnitude between users of the same system.

⚠️ **EA's grey IT is itself a finding worth pursuing.** The workarounds users build are usually the sharpest signal of where the official system fails.

☐ Ask EA teams in follow-up: what grey IT exists around NPWD data analysis, and what does it tell us about what the successor system needs to absorb?

---

## Risk picture H sees on the ground

- **Batteries are increasingly integral to consumer items** — the Nokia 3310 swap-out model is gone; dismantling to extract batteries cleanly is labour-intensive and not amenable to crude shredding
- **Vapes are the canonical fire case**: people bin them, they enter residual waste, get crushed and ignite; storage at permitted facilities is often poor (CA site had a battery box full of water at last visit)
- **Persistent organic pollutants (POPs) in battery plastic encasements** complicate processing; limited UK capacity
- **Wales has bans on incineration and landfill of WEEE** — forces material into recycling routes but does not solve the upstream collection problem
- **Operator quality varies enormously**: from systematic cell-testing for refurbishment through to crush, extract precious metals, dispose of black mass through whatever route

> *"They're not doing it out of the goodness of their hearts."*

- ⚠️ Wishcycling and weak public awareness compound problems upstream
- ⚠️ South Wales vapes trucked to Scotland — no Welsh lithium-ion treatment capacity

---

## Hypotheses status — provisional (one of four planned regulator interviews)

**Validated:**
- The need to see and report on data scoped to one's own jurisdiction (NPWD already enforces this for NRW)
- The need for accreditation workflows that can be picked up and put down without losing context
- The need to access specialist knowledge held elsewhere when the team's own use is too infrequent to retain expertise

**Refined:**
- Any need framed around 'reporting' should be split into **routine** (quarterly returns — works) and **ad-hoc** (Welsh Government requests, audit prep — finding the right report is itself the task). The two have very different system implications.

**Refuted (or weak):**
- Any hypothesised need that assumes a devolved regulator interacts with PCS data is wrong for NRW — and likely for SEPA and DAERA on similar grounds. PCS oversight sits with EA.

**Newly surfaced:**
1. A *"don't make me re-learn this every quarter"* need for infrequent specialist users
2. A cross-regulator **informal support need** that the official support model currently ignores
3. A *"help me find the right report"* need — distinct from the running of reports themselves
4. A successor-system design principle: **analytics inside the system, not bolted on** — derived directly from the RPD/PowerBI experience

---

## Threads to test in EA, SEPA, DAERA interviews

1. Is informal cross-regulator support — specifically the Wales↔Scotland↔NI axis rather than EA-down — the actual support network for the system, with EA functioning as a referral target only when a named contact exists?
2. Is infrequent specialist use, against dominant non-batteries workload, the norm outside England — and does that change what a successor system has to optimise for?
3. Does the RPD/PowerBI pattern (analytics bolted on, grey IT in response, no agreed source of truth) hold for batteries on NPWD — or is it packaging-only?
4. How hard does the move from two evidence categories to seven (under EU 2023/1542 and any UK alignment) land on small teams who already find the current calculation opaque? Does the successor system need to absorb more of the calculation logic itself?
