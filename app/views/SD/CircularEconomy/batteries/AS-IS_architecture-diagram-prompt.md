# Batteries EPR Service Architecture Visual – Generation Prompt

## Prompt: Batteries EPR Service Architecture Visual

Create a clear, structured service architecture diagram for the UK Batteries Extended Producer Responsibility (EPR) system (AS IS).

### Objective

Visualise how data, actors, and systems interact across the service, based on the following components and flows.

---

## 1. Layout requirements

- Use a horizontal, layered architecture diagram
- Organise into 5 horizontal layers (top to bottom):

  1. Actors / Organisations
  2. Front Stage Services
  3. Core System (NPWD)
  4. Operational Systems / External Actors
  5. Regulators / Oversight

- Use boxes for components and arrows for data flows
- Keep layout clean, GOV.UK-style, minimal visual noise

---

## 2. Components to include

### Layer 1 – Actors / Organisations
- Producers:
  - Small portable producers
  - Large portable producers
  - Industrial producers
  - Automotive producers
- Battery Compliance Schemes (BCS)
- Distributors / Retailers

### Layer 2 – Front Stage Services
- GOV.UK guidance
- Registration journeys
- Data submission (annual reporting)
- Take-back information (for distributors/end users)

### Layer 3 – Core System
- NPWD (National Packaging Waste Database)
- Label as: "Registration + POM reporting system"

### Layer 4 – Operational / External Systems
- BCS internal systems
- Take-back & collection systems
- Approved Battery Treatment Operators (ABTOs)
- Approved Battery Exporters (ABEs)

### Layer 5 – Regulators / Oversight
- Environment Agency (EA)
- SEPA / NRW / NIEA
- Office for Product Safety and Standards (OPSS)

---

## 3. Data flows to visualise

Add directional arrows with labels:

**Registration flow**
- Producers → NPWD
- Large portable producers → BCS → NPWD

Label: "Registration data (organisation, battery categories, brand names)"

---

**POM reporting flow**
- Producers → NPWD
- Large portable → BCS → NPWD

Label: "Placed on market data (tonnage, chemistry, category)"

---

**WEEE split data**
- Producers → NPWD

Label: "EEE weight vs battery weight"

---

**Operational flow (outside NPWD)**
- Producers / BCS → Take-back / collection → ABTOs / ABEs

Label: "Collection, treatment, recycling"

---

**Evidence flow**
- ABTOs / ABEs → BCS → Regulators

Label: "Treatment / recycling evidence"

---

**Oversight flow**
- NPWD → Regulators

Label: "Registration + reporting data"

---

## 4. Styling

- Keep colour palette minimal:
  - Light blue → Producer actions
  - Dark blue → Core system (NPWD)
  - Grey → Operational systems
  - Yellow → Regulators
- Use simple icons if available:
  - Factory (producer)
  - Database (NPWD)
  - Recycling symbol (ABTO/ABE)

---

## 5. Key annotations to include

Add small callouts:
- "NPWD captures inputs only (POM data)"
- "BCS acts as intermediary for large portable producers"
- "Operational compliance sits outside core system"
- "Limited end-to-end visibility for producers"

---

## 6. Output format

- Generate as:
  - Diagram (preferred: Mermaid / SVG / structured layout), or
  - JSON / spec suitable for tools like Miro / Figma
- Prioritise clarity over completeness
- Avoid clutter — this is a high-level system view

---

## 7. Tone

- Plain English
- GOV.UK service design style
- Clear, neutral, and functional
