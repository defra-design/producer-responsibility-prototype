# Check if My Business Needs to Register for EPR - v2 Documentation

This folder contains markdown documentation for each page in the "Check if your business needs to register for EPR" service (version 2).

## Flow Overview

```
┌─────────────────┐
│     index       │ (Start page)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  uk-established │ ──────────────────────────────┐
└────────┬────────┘                               │
         │ (UK nation selected)                   │ (outside-uk)
         ▼                                        ▼
┌─────────────────┐                    ┌──────────────────┐
│packaging-activities│ ───────────────▶│  result-not-uk   │
└────────┬────────┘   (none selected)  └──────────────────┘
         │                              ┌──────────────────┐
         │ ────────────────────────────▶│result-no-activities│
         │                              └──────────────────┘
         ▼
┌─────────────────┐
│  charity-status │ ──────────────────▶┌──────────────────┐
└────────┬────────┘   (yes)            │  result-charity  │
         │                              └──────────────────┘
         ▼
┌─────────────────┐
│   insolvency    │ ──────────────────▶┌──────────────────┐
└────────┬────────┘   (yes)            │ result-insolvent │
         │                              └──────────────────┘
         ▼
┌─────────────────┐
│ annual-turnover │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│packaging-tonnage│ ──────────────────▶┌──────────────────────┐
└────────┬────────┘  (large producer)  │result-large-producer │
         │                              └──────────────────────┘
         │ (not large producer)
         ▼
┌─────────────────┐
│ corporate-group │ ──┬──────────────▶ Results based on thresholds
└────────┬────────┘   │
         │ (yes)      │ (no/not-sure)
         ▼            │
┌─────────────────┐   │
│ group-threshold │ ──┴──────────────▶ Results based on group thresholds
└─────────────────┘
```

## Result Pages

| Page | Condition |
|------|-----------|
| `result-below-threshold` | Below turnover/tonnage thresholds |
| `result-charity` | Registered charity |
| `result-insolvent` | Ceased trading due to insolvency |
| `result-large-producer` | Meets large producer threshold |
| `result-small-producer` | Meets small producer threshold |
| `result-no-activities` | No obligated packaging activities |
| `result-not-uk` | Registered outside UK |
| `result-online-marketplace` | Online marketplace operator |

## Session Data Keys

| Key | Page | Values |
|-----|------|--------|
| `uk-nation` | uk-established | england, scotland, wales, northern-ireland, outside-uk |
| `packaging-activities` | packaging-activities | Array of activity values |
| `is-omp` | packaging-activities | true/false |
| `charity-status` | charity-status | yes, no |
| `insolvency` | insolvency | yes, no |
| `annual-turnover` | annual-turnover | under-1m, 1m-to-2m, 2m-plus |
| `packaging-tonnage` | packaging-tonnage | under-25t, 25t-to-50t, 50t-plus |
| `corporate-group` | corporate-group | yes, no, not-sure |
| `group-threshold` | group-threshold | meets-large, meets-small, does-not-meet, not-checked |

## Thresholds Reference

### Large Producer
- Annual turnover: £2 million or more
- Packaging handled: 50 tonnes or more

### Small Producer
- Annual turnover: £1 million to less than £2 million
- Packaging handled: 25 tonnes to less than 50 tonnes

## Regulators by Nation

| Nation | Regulator |
|--------|-----------|
| England | Environment Agency |
| Scotland | Scottish Environment Protection Agency (SEPA) |
| Wales | Natural Resources Wales |
| Northern Ireland | Northern Ireland Environment Agency (NIEA) |
