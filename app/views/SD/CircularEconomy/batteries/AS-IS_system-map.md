# Batteries EPR – AS IS System Map

```mermaid
flowchart TB

  %% ----------------------------
  %% LAYER 1: ACTORS / ORGANISATIONS
  %% ----------------------------
  subgraph L1["Actors / Organisations"]
    direction LR
    SP["Small portable producers"]
    LP["Large portable producers"]
    IP["Industrial battery producers"]
    AP["Automotive battery producers"]
    BCS["Battery Compliance Schemes (BCS)"]
    DR["Distributors / Retailers"]
  end

  %% ----------------------------
  %% LAYER 2: FRONT STAGE SERVICES
  %% ----------------------------
  subgraph L2["Front Stage Services"]
    direction LR
    GOV["GOV.UK guidance"]
    REG["Registration journeys"]
    SUB["Annual data submission"]
    TB["Take-back information"]
  end

  %% ----------------------------
  %% LAYER 3: CORE SYSTEM
  %% ----------------------------
  subgraph L3["Core System"]
    direction LR
    NPWD["NPWD\nRegistration + POM reporting system"]
  end

  %% ----------------------------
  %% LAYER 4: OPERATIONAL / EXTERNAL SYSTEMS
  %% ----------------------------
  subgraph L4["Operational / External Systems"]
    direction LR
    BCSINT["BCS internal systems"]
    COL["Take-back & collection systems"]
    ABTO["Approved Battery Treatment Operators (ABTOs)"]
    ABE["Approved Battery Exporters (ABEs)"]
  end

  %% ----------------------------
  %% LAYER 5: REGULATORS / OVERSIGHT
  %% ----------------------------
  subgraph L5["Regulators / Oversight"]
    direction LR
    EA["Environment Agency (EA)"]
    DEVREG["SEPA / NRW / NIEA"]
    OPSS["Office for Product Safety and Standards (OPSS)"]
  end

  %% ----------------------------
  %% FRONT STAGE ACCESS
  %% ----------------------------
  SP --> GOV
  LP --> GOV
  IP --> GOV
  AP --> GOV
  DR --> GOV

  SP --> REG
  LP --> REG
  IP --> REG
  AP --> REG

  SP --> SUB
  LP --> SUB
  IP --> SUB
  AP --> SUB

  DR --> TB

  %% ----------------------------
  %% REGISTRATION + POM REPORTING FLOWS
  %% ----------------------------
  SP -->|"Registration data\n(name, address, contact details,\nbattery categories, brand names if available)"| NPWD
  IP -->|"Registration data\n+ battery categories + brand names"| NPWD
  AP -->|"Registration data\n+ battery categories + brand names"| NPWD

  LP -->|"Join scheme / provide producer data"| BCS
  BCS -->|"Registration data for members"| NPWD

  SP -->|"POM data\n(tonnage, chemistry)"| NPWD
  IP -->|"POM data\n(tonnage, chemistry, brand names)"| NPWD
  AP -->|"POM data\n(tonnage, chemistry, brand names)"| NPWD
  BCS -->|"POM data for large portable producers\n(current year + previous 2 years)"| NPWD

  SP -->|"EEE weight vs battery weight\n(where batteries are embedded in products)"| NPWD
  LP -->|"EEE weight vs battery weight\n(via producer records / scheme support where relevant)"| BCS
  IP -->|"EEE weight vs battery weight"| NPWD
  AP -->|"EEE weight vs battery weight"| NPWD

  %% ----------------------------
  %% OPERATIONAL COMPLIANCE FLOWS
  %% ----------------------------
  LP --> BCSINT
  BCS --> BCSINT
  BCSINT -->|"Portable battery collection arrangements"| COL

  IP -->|"Direct take-back obligation"| COL
  AP -->|"Direct take-back obligation"| COL
  DR -->|"Portable waste batteries from collection points"| COL

  COL --> ABTO
  COL --> ABE

  %% ----------------------------
  %% EVIDENCE / OUTCOME FLOWS
  %% ----------------------------
  ABTO -->|"Treatment / recycling evidence"| BCS
  ABE -->|"Export / recycling evidence"| BCS

  %% ----------------------------
  %% OVERSIGHT FLOWS
  %% ----------------------------
  NPWD -->|"Registration + reporting data"| EA
  NPWD -->|"Registration + reporting data"| DEVREG
  NPWD -->|"Registration + reporting data"| OPSS

  BCS -->|"Scheme reporting / compliance information"| EA
  BCS -->|"Scheme reporting / compliance information"| DEVREG

  ABTO -->|"Operational evidence / compliance records"| EA
  ABE -->|"Operational evidence / compliance records"| EA

  COL -->|"Take-back compliance visibility"| OPSS
  DR -->|"Retailer take-back obligations"| OPSS

  %% ----------------------------
  %% CALLOUTS
  %% ----------------------------
  C1["NPWD captures inputs only\n(mainly registration + POM data)"]
  C2["BCS acts as intermediary\nfor large portable producers"]
  C3["Operational compliance sits\noutside the core system"]
  C4["Limited end-to-end visibility\nfor producers"]

  NPWD -.-> C1
  BCS -.-> C2
  COL -.-> C3
  SP -.-> C4

  %% ----------------------------
  %% STYLES
  %% ----------------------------
  classDef actor fill:#d9ecf7,stroke:#1d4f73,color:#111;
  classDef front fill:#eaf4fb,stroke:#5b8aa6,color:#111;
  classDef core fill:#1f5a8a,stroke:#1f5a8a,color:#fff;
  classDef ops fill:#d9d9d9,stroke:#777,color:#111;
  classDef regulator fill:#f6f0c2,stroke:#a18d2f,color:#111;
  classDef note fill:#ffffff,stroke:#999,stroke-dasharray: 4 4,color:#111;

  class SP,LP,IP,AP,BCS,DR actor;
  class GOV,REG,SUB,TB front;
  class NPWD core;
  class BCSINT,COL,ABTO,ABE ops;
  class EA,DEVREG,OPSS regulator;
  class C1,C2,C3,C4 note;
```
