# Decision-tree pages

Each versioned journey folder can have a `decision-tree.html` that shows the journey's branching as Mermaid diagrams. The diagram documents the flow as implemented in the routes, so update it whenever a route's branching changes.

## Mermaid

- Load Mermaid 10 from `https://cdn.jsdelivr.net/npm/mermaid@10/dist/mermaid.min.js` and initialise it with `securityLevel: 'loose'`, which click handlers on nodes need.
- Node shapes: questions are diamonds `{...}`, outcomes are rounded `([...])`, states are rectangles `[...]`.
- `classDef` fills: question `#1d70b8`, outcome `#00703c`, state `#505a5f`, start `#0b0c0c`, skip or error `#d4351c`.
- When a page has several diagrams, give each its own node-ID prefix (`F_` full view, `S_` small producer, `LA_` large producer) so the IDs stay unique.
- **Derived answers**: when a question is skipped because an earlier answer settles it, draw labelled edges from the earlier node (for example, `"Yes – widely collected at kerbside"`) in place of a node for the skipped question.
- Wrap each diagram in an element with an `aria-label` describing the flow, since screen readers cannot read the rendered SVG.

## Diagrams inside GOV.UK Tabs

Mermaid cannot lay out a diagram while its panel is hidden, so render each panel's diagrams when the panel is first shown:

- Tabs container has `data-module="govuk-tabs"`; each tab link is `href="#<panel-id>"`, and each panel has that `id` and class `govuk-tabs__panel` (plus `govuk-tabs__panel--hidden` on every panel except the first). Tabs switch by anchor so the page never reloads.
- Initialise with `startOnLoad: false`, render the first panel on `DOMContentLoaded`, and on each tab click run `mermaid.run({ nodes: panel.querySelectorAll('.mermaid:not([data-processed])') })`.
