# Blueprint Data Structure

All blueprint content is now managed in `blueprintData.json`.

## Structure

```json
{
  "asIs": {
    "phases": [...],      // Array of phase objects
    "gridData": {...}     // Object with tile data
  },
  "toBe": {
    "phases": [...],      // Array of phase objects  
    "gridData": {...}     // Object with tile data
  }
}
```

## Phase Format

```json
{
  "id": "p1",
  "title": "1. Phase Title",
  "description": "Phase description"
}
```

## Tile Format

Each tile key is `${phaseId}-${swimlaneId}` (e.g., `"p1-producer"`):

```json
{
  "p1-producer": {
    "title": "Tile Title",
    "summary": "Brief summary",
    "content": [
      {
        "label": "1.1 Step Label",
        "text": "Description text. Future: Optional future state description."
      }
    ]
  }
}
```

## Tags

Tags can be added to labels or text: `[PREPOPULATE]`, `[AUTOMATE]`, `[AUTOMATE-PARTIAL]`, `[MANUAL]`

## Migration

To migrate existing data from `blueprintContent.js`:
1. Copy the `gridData` object
2. Convert to JSON format
3. Add to `toBe.gridData` in `blueprintData.json`
