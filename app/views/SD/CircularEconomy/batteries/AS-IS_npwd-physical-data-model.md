# Batteries EPR — NPWD physical data model (extracted from ERD SVG)

**Source:** `BATTERIES-MASTER-ERD.svg` (Mermaid ER diagram)  
**Entities:** 37 · **Cross-entity edges:** 23 · **Self-referential entities:** 7  
**Status:** Verbatim extraction of physical schema. Complements the conceptual model in `AS-IS_producer-data-npwd.md`.

---

## Reading notes

- **Physical, not conceptual.** This is the underlying NPWD batteries schema. Several conceptual entities from the AS-IS doc (`PRODUCER`, `BRAND`, `APPROVED_PERSON`, `BCS`) are not first-class tables here — they're represented as `OrgId` foreign keys into a shared organisation model that sits outside this SVG.
- **Mid-migration tables.** Four entity pairs are present in both an original and a `…New…` form (see *Scheme submissions — quarterly* and *Reprocessor returns*). The `…New…` variants carry explicit `BatteryChemistryId` and `BatterySubCategoryId` FKs; the originals use string codes (`BatteryTypeCode`) or generic `EntityId` columns. The schema appears part-way through normalising tonnage breakdowns onto reference tables.
- **Submission chaining.** Seven entities (mostly `…Submission`) have self-referential edges driven by `ReplacedById` / `ParentApprovalId` / `ParentSubCategoryId` columns. Resubmissions are kept as chains rather than overwrites.
- **All cardinalities `1 → 0..*`.** No many-to-many or 0..1 relationships in the diagram — every relationship is a parent table with a child collection.
- **Type abbreviations.** `UID` = uniqueidentifier, `VC` = varchar, `CHAR` = char, `BIT` = bit, `DEC` = decimal, `DT` = datetime, `FLOAT` = float.

---


## Reference / lookup


### ApprovalType

| Column | Type | Key |
|---|---|---|
| `ApprovalTypeId` | uniqueidentifier | PK |
| `ApprovalTypeCode` | varchar |  |
| `ApprovalTypeDesc` | varchar |  |

**References (outbound):** `1 → 0..*` **ReprocessorApproval**; `1 → 0..*` **ReprocessorApprovalSubmission**

### BatteryChemistry

| Column | Type | Key |
|---|---|---|
| `BatteryChemistryId` | uniqueidentifier | PK |
| `ChemistryName` | varchar |  |
| `IsPortable` | bit |  |
| `IsIndustrial` | bit |  |
| `IsAutomotive` | bit |  |
| `IsMarketOnly` | bit |  |

**References (outbound):** `1 → 0..*` **BatteryChemistryMap**; `1 → 0..*` **IndAutoSubmissionTonnage**; `1 → 0..*` **SmallProducerSubmissionTonnage**; `1 → 0..*` **ReprocessorNewAnnualTonnage**; `1 → 0..*` **ReprocessorNewQtrTonnage**

### BatterySubcategory · *self-referential*

| Column | Type | Key |
|---|---|---|
| `BatterySubCategoryId` | uniqueidentifier | PK |
| `BatteryCategory` | char |  |
| `ParentSubCategoryId` | uniqueidentifier |  |
| `ActsAsCategory` | bit |  |

**References (outbound):** `1 → 0..*` **BatteryChemistryMap**; `1 → 0..*` **IndAutoSubmissionTonnage**; `1 → 0..*` **SmallProducerSubmissionTonnage**; `1 → 0..*` **ReprocessorNewAnnualTonnage**; `1 → 0..*` **ReprocessorNewQtrTonnage**  
**Self-referential:** parent-child or version chain (likely via `ParentSubCategoryId`)

### BatteryChemistryMap

| Column | Type | Key |
|---|---|---|
| `BatteryChemistryMapId` | uniqueidentifier | PK |
| `BatteryChemistryId` | uniqueidentifier | FK |
| `BatterySubCategoryId` | uniqueidentifier | FK |
| `Type` | char |  |
| `Allow` | bit |  |

**Referenced by (inbound):** **BatteryChemistry** `1 → 0..*`; **BatterySubcategory** `1 → 0..*`

### ObligationTarget

| Column | Type | Key |
|---|---|---|
| `ObligationTargetId` | uniqueidentifier | PK |
| `CompliancePeriodId` | uniqueidentifier | FK |
| `Target` | decimal |  |

---

## Producer identity & registration


### ProducerLoginRequest

| Column | Type | Key |
|---|---|---|
| `ProducerLoginRequestId` | uniqueidentifier | PK |
| `LoginRequestId` | uniqueidentifier | FK |

### ProducerRegistration

| Column | Type | Key |
|---|---|---|
| `ProducerRegistrationId` | uniqueidentifier | PK |
| `ProducerOrgId` | uniqueidentifier | FK |
| `SchemeOrgId` | uniqueidentifier |  |
| `AgencyOrgId` | uniqueidentifier |  |
| `CompliancePeriodId` | uniqueidentifier | FK |
| `StatusId` | uniqueidentifier |  |
| `RegistrationNo` | varchar |  |
| `IsIndustrial` | bit |  |
| `IsAutomotive` | bit |  |
| `IsPortable` | bit |  |

**References (outbound):** `1 → 0..*` **Evidence**

### ProducerRegistrationSubmission · *self-referential*

| Column | Type | Key |
|---|---|---|
| `ProducerRegistrationSubmissionId` | uniqueidentifier | PK |
| `SubmissionId` | uniqueidentifier |  |
| `ReplacedById` | uniqueidentifier | FK |
| `StatusHistoryId` | uniqueidentifier | FK |
| `CompanyName` | varchar |  |
| `SICCode` | varchar |  |

**Self-referential:** parent-child or version chain (likely via `ReplacedById`)

---

## Compliance scheme registration


### SchemeApproval

| Column | Type | Key |
|---|---|---|
| `SchemeApprovalId` | uniqueidentifier | PK |
| `SchemeOrgId` | uniqueidentifier | FK |
| `AgencyId` | uniqueidentifier | FK |
| `ApprovedCompliancePeriodId` | uniqueidentifier | FK |
| `StatusId` | uniqueidentifier | FK |
| `EvidenceAvailableStatusId` | uniqueidentifier |  |
| `ApprovalNo` | varchar |  |

### SchemeApprovalSubmission

| Column | Type | Key |
|---|---|---|
| `SchemeApprovalSubmissionId` | uniqueidentifier | PK |
| `SubmissionId` | uniqueidentifier | FK |
| `StatusHistoryId` | uniqueidentifier | FK |
| `ReplacedBy` | uniqueidentifier |  |
| `SchemeName` | varchar |  |

### SchemeMembers

| Column | Type | Key |
|---|---|---|
| `MemberId` | uniqueidentifier | PK |
| `ImportId` | uniqueidentifier | FK |
| `OrgId` | uniqueidentifier | FK |
| `MemberName` | varchar |  |
| `SchemeRefNumber` | varchar |  |

### SchemeJoiners

| Column | Type | Key |
|---|---|---|
| `JoinerId` | uniqueidentifier | PK |
| `ImportId` | uniqueidentifier | FK |
| `OrgId` | uniqueidentifier | FK |

### SchemeLeavers

| Column | Type | Key |
|---|---|---|
| `LeaverId` | uniqueidentifier | PK |
| `ImportId` | uniqueidentifier | FK |
| `OrgId` | uniqueidentifier | FK |
| `ReasonForLeavingCode` | varchar |  |

### SchemeObligation

| Column | Type | Key |
|---|---|---|
| `SchemeObligationId` | uniqueidentifier | PK |
| `OrgId` | uniqueidentifier | FK |
| `CompliancePeriodId` | uniqueidentifier | FK |
| `ObligationTonnes` | decimal |  |

---

## Reprocessor (ABTO / ABE) approvals


### ReprocessorApproval · *self-referential*

| Column | Type | Key |
|---|---|---|
| `ReprocessorApprovalId` | uniqueidentifier | PK |
| `OrgId` | uniqueidentifier | FK |
| `ParentOrgId` | uniqueidentifier | FK |
| `ParentApprovalId` | uniqueidentifier | FK |
| `AgencyOrgId` | uniqueidentifier | FK |
| `ApprovalTypeId` | uniqueidentifier | FK |
| `CompliancePeriodId` | uniqueidentifier | FK |
| `ReprocessorApprovalSubmissionId` | uniqueidentifier | FK |
| `ApprovalNo` | varchar |  |
| `IsPortable` | bit |  |
| `IsIndustrial` | bit |  |
| `IsAutomotive` | bit |  |

**References (outbound):** `1 → 0..*` **ReprocessorApprovalSubmission**; `1 → 0..*` **ReprocessorAnnualSubmission**; `1 → 0..*` **ReprocessorQtrSubmission**  
**Referenced by (inbound):** **ApprovalType** `1 → 0..*`; **ReprocessorApprovalSubmission** `1 → 0..*`  
**Self-referential:** parent-child or version chain (likely via `ParentOrgId, ParentApprovalId`)

### ReprocessorApprovalSubmission · *self-referential*

| Column | Type | Key |
|---|---|---|
| `ReprocessorApprovalSubmissionId` | uniqueidentifier | PK |
| `SubmissionId` | uniqueidentifier |  |
| `ApprovalTypeId` | uniqueidentifier | FK |
| `CompanyTypeId` | uniqueidentifier | FK |
| `ReprocessorApprovalId` | uniqueidentifier | FK |
| `ReplacedById` | uniqueidentifier | FK |
| `StatusHistoryId` | uniqueidentifier | FK |

**References (outbound):** `1 → 0..*` **ReprocessorApproval**; `1 → 0..*` **ReprocessorApprovalSite**; `1 → 0..*` **ReprocessorApprovalAgency**  
**Referenced by (inbound):** **ApprovalType** `1 → 0..*`; **ReprocessorApproval** `1 → 0..*`  
**Self-referential:** parent-child or version chain (likely via `ReplacedById`)

### ReprocessorApprovalSite

| Column | Type | Key |
|---|---|---|
| `ReprocessorApprovalSiteId` | uniqueidentifier | PK |
| `ReprocessorApprovalSubmissionId` | uniqueidentifier | FK |
| `OrgId` | uniqueidentifier | FK |
| `SiteName` | varchar |  |
| `IsDeleted` | bit |  |

**Referenced by (inbound):** **ReprocessorApprovalSubmission** `1 → 0..*`

### ReprocessorApprovalAgency

| Column | Type | Key |
|---|---|---|
| `ReprocessorApprovalAgencyId` | uniqueidentifier | PK |
| `ReprocessorApprovalSubmissionId` | uniqueidentifier | FK |
| `AcceptedDate` | datetime |  |
| `DeterminationDueDate` | datetime |  |

**Referenced by (inbound):** **ReprocessorApprovalSubmission** `1 → 0..*`

---

## Producer POM data — industrial / automotive


### IndustrialAutomotiveAnnualSubmission · *self-referential*

| Column | Type | Key |
|---|---|---|
| `IndustrialAutomotiveAnnualSubmissionId` | uniqueidentifier | PK |
| `SubmissionId` | uniqueidentifier |  |
| `ReplacedById` | uniqueidentifier | FK |
| `StatusHistoryId` | uniqueidentifier | FK |
| `UseDetailedDataEntry` | bit |  |

**References (outbound):** `1 → 0..*` **IndAutoSubmissionTonnage**  
**Self-referential:** parent-child or version chain (likely via `ReplacedById`)

### IndAutoSubmissionTonnage

| Column | Type | Key |
|---|---|---|
| `IndAutoSubmissionTonnageId` | uniqueidentifier | PK |
| `IndustrialAutomotiveAnnualSubmissionId` | uniqueidentifier | FK |
| `BatteryChemistryId` | uniqueidentifier | FK |
| `BatterySubCategoryId` | uniqueidentifier | FK |
| `BatteryCategory` | char |  |
| `Activity` | varchar |  |
| `Tonnes` | decimal |  |

**Referenced by (inbound):** **IndustrialAutomotiveAnnualSubmission** `1 → 0..*`; **BatteryChemistry** `1 → 0..*`; **BatterySubcategory** `1 → 0..*`

---

## Producer POM data — small producer


### SmallProducerAnnualSubmission

| Column | Type | Key |
|---|---|---|
| `SmallProducerAnnualSubmissionId` | uniqueidentifier | PK |
| `SubmissionId` | uniqueidentifier |  |
| `StatusHistoryId` | uniqueidentifier | FK |
| `UseDetailedDataEntry` | bit |  |

**References (outbound):** `1 → 0..*` **SmallProducerSubmissionTonnage**

### SmallProducerSubmissionTonnage

| Column | Type | Key |
|---|---|---|
| `SmallProducerSubmissionTonnageId` | uniqueidentifier | PK |
| `SmallProducerAnnualSubmissionId` | uniqueidentifier | FK |
| `BatteryChemistryId` | uniqueidentifier | FK |
| `BatterySubCategoryId` | uniqueidentifier | FK |
| `Tonnes` | decimal |  |

**Referenced by (inbound):** **SmallProducerAnnualSubmission** `1 → 0..*`; **BatteryChemistry** `1 → 0..*`; **BatterySubcategory** `1 → 0..*`

---

## Reprocessor returns — annual


### ReprocessorAnnualSubmission · *self-referential*

| Column | Type | Key |
|---|---|---|
| `ReprocessorAnnualSubmissionId` | uniqueidentifier | PK |
| `SubmissionId` | uniqueidentifier | FK |
| `ReprocessorApprovalId` | uniqueidentifier | FK |
| `ReplacedById` | uniqueidentifier | FK |
| `StatusHistoryId` | uniqueidentifier | FK |

**References (outbound):** `1 → 0..*` **ReprocessorAnnualTonnage**; `1 → 0..*` **ReprocessorNewAnnualTonnage**  
**Referenced by (inbound):** **ReprocessorApproval** `1 → 0..*`  
**Self-referential:** parent-child or version chain (likely via `ReplacedById`)

### ReprocessorAnnualTonnage

| Column | Type | Key |
|---|---|---|
| `ReprocessorAnnualTonnageId` | uniqueidentifier | PK |
| `ReprocessorAnnualSubmissionId` | uniqueidentifier | FK |
| `EntityTypeId` | uniqueidentifier | FK |
| `EntityId` | uniqueidentifier |  |

**Referenced by (inbound):** **ReprocessorAnnualSubmission** `1 → 0..*`

### ReprocessorNewAnnualTonnage

| Column | Type | Key |
|---|---|---|
| `ReprocessorNewAnnualTonnageId` | uniqueidentifier | PK |
| `ReprocessorAnnualSubmissionId` | uniqueidentifier | FK |
| `EntityTypeId` | uniqueidentifier | FK |
| `BatteryChemistryId` | uniqueidentifier | FK |
| `BatterySubCategoryId` | uniqueidentifier | FK |

**Referenced by (inbound):** **ReprocessorAnnualSubmission** `1 → 0..*`; **BatteryChemistry** `1 → 0..*`; **BatterySubcategory** `1 → 0..*`

---

## Reprocessor returns — quarterly


### ReprocessorQtrSubmission · *self-referential*

| Column | Type | Key |
|---|---|---|
| `ReprocessorQtrSubmissionId` | uniqueidentifier | PK |
| `SubmissionId` | uniqueidentifier | FK |
| `ReprocessorApprovalId` | uniqueidentifier | FK |
| `ReplacedById` | uniqueidentifier | FK |
| `StatusHistoryId` | uniqueidentifier | FK |

**Referenced by (inbound):** **ReprocessorApproval** `1 → 0..*`  
**Self-referential:** parent-child or version chain (likely via `ReplacedById`)

### ReprocessorQtrTonnage

| Column | Type | Key |
|---|---|---|
| `ReprocessorQtrTonnageId` | uniqueidentifier | PK |
| `ReprocessorQtrSubmissionId` | uniqueidentifier |  |
| `EntityTypeId` | uniqueidentifier | FK |
| `EntityId` | uniqueidentifier |  |

### ReprocessorNewQtrTonnage

| Column | Type | Key |
|---|---|---|
| `ReprocessorNewQtrTonnageId` | uniqueidentifier | PK |
| `ReprocessorQtrSubmissionId` | uniqueidentifier |  |
| `EntityTypeId` | uniqueidentifier | FK |
| `BatteryChemistryId` | uniqueidentifier | FK |
| `BatterySubCategoryId` | uniqueidentifier | FK |

**Referenced by (inbound):** **BatteryChemistry** `1 → 0..*`; **BatterySubcategory** `1 → 0..*`

---

## Scheme submissions — industrial / automotive


### SchemeIndustrialAutomotiveSubmission

| Column | Type | Key |
|---|---|---|
| `SchemeIndAutoSubmissionId` | uniqueidentifier | PK |
| `ImportId` | uniqueidentifier | FK |
| `CompliancePeriodId` | uniqueidentifier | FK |
| `OrgId` | uniqueidentifier | FK |

### SchemeNewIndustrialAutomotiveSubmission

| Column | Type | Key |
|---|---|---|
| `SchemeIndAutoSubmissionId` | uniqueidentifier | PK |
| `ImportId` | uniqueidentifier | FK |
| `CompliancePeriodId` | uniqueidentifier | FK |
| `OrgId` | uniqueidentifier | FK |

---

## Scheme submissions — quarterly (legacy + new)


### SchemeQuarterlyMarketData

| Column | Type | Key |
|---|---|---|
| `QuarterlyMarketDataId` | uniqueidentifier | PK |
| `ImportId` | uniqueidentifier | FK |
| `CompliancePeriodId` | uniqueidentifier | FK |
| `OrgId` | uniqueidentifier | FK |

### SchemeQuarterlyWasteBatteries

| Column | Type | Key |
|---|---|---|
| `QuarterlyWasteBatteriesId` | uniqueidentifier | PK |
| `ImportId` | uniqueidentifier | FK |
| `CompliancePeriodId` | uniqueidentifier | FK |
| `BatteryTypeCode` | varchar |  |

### SchemeNewQuarterlyMarketData

| Column | Type | Key |
|---|---|---|
| `QuarterlyMarketDataId` | uniqueidentifier | PK |
| `ImportId` | uniqueidentifier |  |
| `CompliancePeriodId` | uniqueidentifier |  |
| `OrgId` | uniqueidentifier |  |

### SchemeNewQuarterlyWasteBatteries

| Column | Type | Key |
|---|---|---|
| `QuarterlyWasteBatteriesId` | uniqueidentifier | PK |
| `ImportId` | uniqueidentifier |  |
| `CompliancePeriodId` | uniqueidentifier |  |
| `BatteryTypeCode` | varchar |  |

### SchemeQtrMarketTonnage

| Column | Type | Key |
|---|---|---|
| `SchemeQtrMarketTonnageId` | uniqueidentifier | PK |
| `SchemeOrgId` | uniqueidentifier | FK |
| `MemberOrgId` | uniqueidentifier | FK |
| `CompliancePeriodId` | uniqueidentifier | FK |
| `LeadAcidTonnes` | decimal |  |
| `NickelCadiumTonnes` | decimal |  |
| `OtherTonnes` | decimal |  |

### SchemeQtrWasteTonnage

| Column | Type | Key |
|---|---|---|
| `SchemeQtrWasteTonnageId` | uniqueidentifier | PK |
| `SchemeOrgId` | uniqueidentifier | FK |
| `CompliancePeriodId` | uniqueidentifier | FK |

---

## Evidence


### Evidence

| Column | Type | Key |
|---|---|---|
| `EvidenceId` | uniqueidentifier | PK |
| `EntityTypeId` | uniqueidentifier | FK |
| `IssuedFromEntityTypeId` | uniqueidentifier | FK |
| `IssuedFromEntityId` | uniqueidentifier |  |
| `IssuedByOrgId` | uniqueidentifier | FK |
| `IssuedToProducerRegistrationId` | uniqueidentifier | FK |
| `IssuedToOrgId` | uniqueidentifier | FK |
| `StatusId` | uniqueidentifier | FK |
| `EvidenceNo` | varchar |  |
| `EvidenceTonnes` | float |  |

**Referenced by (inbound):** **ProducerRegistration** `1 → 0..*`

---

## All cross-entity relationships (23)

| From | Cardinality | To |
|---|---|---|
| **BatteryChemistry** | `1 → 0..*` | **BatteryChemistryMap** |
| **BatterySubcategory** | `1 → 0..*` | **BatteryChemistryMap** |
| **ApprovalType** | `1 → 0..*` | **ReprocessorApproval** |
| **ReprocessorApprovalSubmission** | `1 → 0..*` | **ReprocessorApproval** |
| **ApprovalType** | `1 → 0..*` | **ReprocessorApprovalSubmission** |
| **ReprocessorApproval** | `1 → 0..*` | **ReprocessorApprovalSubmission** |
| **ReprocessorApprovalSubmission** | `1 → 0..*` | **ReprocessorApprovalSite** |
| **ReprocessorApprovalSubmission** | `1 → 0..*` | **ReprocessorApprovalAgency** |
| **IndustrialAutomotiveAnnualSubmission** | `1 → 0..*` | **IndAutoSubmissionTonnage** |
| **BatteryChemistry** | `1 → 0..*` | **IndAutoSubmissionTonnage** |
| **BatterySubcategory** | `1 → 0..*` | **IndAutoSubmissionTonnage** |
| **SmallProducerAnnualSubmission** | `1 → 0..*` | **SmallProducerSubmissionTonnage** |
| **BatteryChemistry** | `1 → 0..*` | **SmallProducerSubmissionTonnage** |
| **BatterySubcategory** | `1 → 0..*` | **SmallProducerSubmissionTonnage** |
| **ReprocessorApproval** | `1 → 0..*` | **ReprocessorAnnualSubmission** |
| **ReprocessorAnnualSubmission** | `1 → 0..*` | **ReprocessorAnnualTonnage** |
| **ReprocessorAnnualSubmission** | `1 → 0..*` | **ReprocessorNewAnnualTonnage** |
| **BatteryChemistry** | `1 → 0..*` | **ReprocessorNewAnnualTonnage** |
| **BatterySubcategory** | `1 → 0..*` | **ReprocessorNewAnnualTonnage** |
| **ReprocessorApproval** | `1 → 0..*` | **ReprocessorQtrSubmission** |
| **BatteryChemistry** | `1 → 0..*` | **ReprocessorNewQtrTonnage** |
| **BatterySubcategory** | `1 → 0..*` | **ReprocessorNewQtrTonnage** |
| **ProducerRegistration** | `1 → 0..*` | **Evidence** |

---

## Self-referential entities (7)

These entities reference themselves, typically through a `ReplacedById`, `ParentSubCategoryId`, or `ParentApprovalId` column. The pattern supports submission version chains and reference-data hierarchy.

| Entity | Likely self-ref column(s) |
|---|---|
| **BatterySubcategory** | `ParentSubCategoryId` |
| **ProducerRegistrationSubmission** | `ReplacedById` |
| **ReprocessorApproval** | `ParentOrgId`, `ParentApprovalId` |
| **ReprocessorApprovalSubmission** | `ReplacedById` |
| **IndustrialAutomotiveAnnualSubmission** | `ReplacedById` |
| **ReprocessorAnnualSubmission** | `ReplacedById` |
| **ReprocessorQtrSubmission** | `ReplacedById` |

---

## Comparison with the conceptual AS-IS model

Entities in `AS-IS_producer-data-npwd.md` (conceptual) mapped to entities in this SVG (physical):

| Conceptual entity (AS-IS doc) | Physical equivalent (SVG) | Notes |
|---|---|---|
| `PRODUCER` | *(not in SVG — referenced as `ProducerOrgId`)* | Lives in a shared organisation model outside this diagram |
| `APPROVED_PERSON` | *(not in SVG)* | Same — likely outside this scope, or modelled via roles on the organisation entity |
| `BRAND` | *(not in SVG)* | Same |
| `BCS` (compliance scheme) | *(not as a table — appears as `SchemeOrgId`)* | `SchemeApproval` + `SchemeApprovalSubmission` model the scheme's *approval*, not the scheme itself |
| `PRODUCER_REGISTRATION` | `ProducerRegistration` + `ProducerRegistrationSubmission` | Two tables: live record + submission-version chain |
| `POM_SUBMISSION` | Split across `IndustrialAutomotiveAnnualSubmission`, `SmallProducerAnnualSubmission`, `SchemeIndustrialAutomotiveSubmission`, `SchemeQuarterlyMarketData` | The conceptual single submission is many tables in practice, partitioned by producer type and cadence |
| `POM_LINE_ITEM` | `IndAutoSubmissionTonnage`, `SmallProducerSubmissionTonnage`, `SchemeQtrMarketTonnage` | One tonnage table per submission flavour |
| `EMBEDDED_BATTERY_DECLARATION` | *(not in SVG)* | Conceptual model has it; physical schema doesn't appear to |
| `BATTERY_CATEGORY` | `BatterySubcategory` (with `ActsAsCategory` flag) | Hierarchical — categories and subcategories share one table |
| `BATTERY_CHEMISTRY` | `BatteryChemistry` | Plus `BatteryChemistryMap` to constrain which chemistries belong to which subcategory |
| `EXPORT_TRACKING` | *(not in SVG as a dedicated table)* | Likely folded into `ReprocessorAnnualSubmission` (for ABEs) and its tonnage children |

**Net-new entities in the SVG not in the conceptual model:**

- `ApprovalType` — lookup for reprocessor approval categories (treatment facility vs exporter, portable vs ind/auto)
- `BatteryChemistryMap` — explicit join table constraining which chemistries can be reported for which subcategory, with a `Type` discriminator and `Allow` flag
- `ObligationTarget` — UK collection-rate target per compliance period (the 45% in the obligation formula)
- `ProducerLoginRequest` — auth/login tracking
- `SchemeJoiners` / `SchemeLeavers` — explicit join/leave tracking on top of `SchemeMembers` (the *Joiners* and *Leavers* tabs on the Excel templates)
- `SchemeObligation` — calculated obligation tonnes per scheme per period (the headline indicative figure)
- `ReprocessorApprovalSite` / `ReprocessorApprovalAgency` — the per-site and per-agency decision parts of an approval (Part 1 walkthrough: 'Site Determination' screen)
- `Evidence` — the BEN model with `IssuedFromEntityType`, `IssuedTo…` polymorphic linkage
- Eight scheme-submission tables (`SchemeIndustrialAutomotiveSubmission`, `SchemeQuarterlyMarketData` etc.) plus their `…New…` migration variants
