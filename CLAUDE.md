# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev     # Start dev server with hot reload (use this during active development)
npm run serve   # Start without hot reload
npm run start   # Production start
```

The server runs on http://localhost:3000 by default.

---

## Project overview

This is a GOV.UK Prototype Kit (v13) project built with Nunjucks templates and Express routes. It prototypes producer responsibility services (Packaging EPR, DWT, etc.) under the `3r` namespace. All work must follow the GOV.UK Design System and GOV.UK Service Standard.

---

## Service areas and router structure

All routes are mounted in `app/routes.js`, which delegates to three sub-routers:

| Mount point | Router file | Covers |
|---|---|---|
| `/v2` | `app/routes/v2.js` | Legacy registration flow |
| `/testing` | `app/routes/testing.js` | Testing/staging pages |
| `/3r` | `app/routes/3r.js` | All active producer responsibility work |

`app/routes/3r.js` is the primary routes file. It in turn mounts:
- `/3r/regulator` → `routes/regulator.js` (case/submission management)
- `/3r/regulator/v2` → `routes/regulator-v2.js` (updated regulator view)

Active service areas under `/3r`:

| URL prefix | Purpose |
|---|---|
| `/3r/pom/report-creator/` | POM packaging data entry (unversioned baseline) |
| `/3r/pom/report-creator/v2/` | Optimised POM flow — uses `v2Get`/`v2Post` helpers |
| `/3r/pom/report-creator/v3/` | Previous POM flow (`v3Get`/`v3Post`) |
| `/3r/pom/report-creator/v4/` | Item-first POM flow (current live start at `/3r/pom`) |
| `/3r/pom/report-creator/v5/` | Next iteration of the item-first POM flow |
| `/3r/check-registration/v1/` | EPR eligibility checker v1 |
| `/3r/check-registration/v2/` | EPR eligibility checker v2 (adds inline validation) |
| `/3r/check-registration/v3/` | EPR eligibility checker v3 |
| `/3r/regulator/` | Regulator dashboard (cases, submissions, obligations, payments) |
| `/3r/obligations/` | Recycling obligations targets and PRN/PERN tracking |
| `/3r/enrolment/` | Organisation enrolment (account creation, address, compliance scheme) |

Views mirror the URL structure under `app/views/3r/`.

### `v2Get` / `v2Post` helpers

These shorthand functions in `3r.js` reduce boilerplate for the POM v2 flow:

```js
function v2Get(path, viewName) { /* renders 3r/pom/report-creator/v2/<path> */ }
function v2Post(path, fn)      { /* registers POST at /pom/report-creator/v2/<path> */ }
```

When adding a new version of the item-first flow (v4/v5), pass another tag to `registerReportCreator` in `3r.js` and copy the views folder. The shared routes live in `app/routes/report-creator-item-first.js`.

### Prototype error validation toggle

A session flag `errorValidation` (set via `POST /3r/prototype-settings/error-validation`) enables/disables field validation. Check it in POST handlers using the `isValidationEnabled(request)` helper defined in `3r.js`. Store error flags as `error-<field-name>` in session and check them in the view.

---

## Stack

- **Framework**: GOV.UK Prototype Kit 13.x
- **Templates**: Nunjucks (`.html` files in `app/views/`)
- **Routes**: Express in `app/routes/3r.js`
- **Components**: GOV.UK Frontend 5.x (`govuk-frontend`)
- **Base layout**: `layouts/3r.html`
- **Session data**: `req.session.data` / `request.session.data`

---

## GOV.UK Design System rules

### Components

- Always use GOV.UK Frontend Nunjucks macros — never hand-roll equivalent HTML
- Import macros with `{% from "govuk/components/<name>/macro.njk" import govuk<Name> %}`
- Use the correct macro name: `govukButton`, `govukRadios`, `govukInput`, `govukTable`, `govukTabs`, `govukDetails`, etc.
- Pass options as objects, never as positional arguments
- Do not use deprecated component APIs — check against GOV.UK Frontend 5.x docs

### GOV.UK Tabs

- Use `data-module="govuk-tabs"` on the container — GOV.UK Frontend JS handles show/hide
- Each tab `<a>` must link to a panel by anchor: `href="#panel-id"`
- Each panel must have a matching `id` and class `govuk-tabs__panel`
- Non-active panels get `govuk-tabs__panel--hidden`
- Do not use URL query params (`?tab=X`) for tab switching — this causes page reloads and breaks Mermaid diagrams
- If rendering Mermaid inside tabs: set `startOnLoad: false`, render first panel on `DOMContentLoaded`, re-render on tab click using `mermaid.run({ nodes: panel.querySelectorAll('.mermaid:not([data-processed])') })`

### Layout and spacing

- Use `govuk-grid-row` / `govuk-grid-column-*` for layout
- Use GOV.UK spacing utility classes (`govuk-!-margin-*`, `govuk-!-padding-*`) — never custom margins/padding on page-level elements
- Two-thirds column (`govuk-grid-column-two-thirds`) for forms and questions
- Full-width column (`govuk-grid-column-full`) for data-heavy pages (tables, diagrams)

### Typography

- Page headings: `govuk-heading-xl` (h1), `govuk-heading-l` (h2), `govuk-heading-m` (h3), `govuk-heading-s` (h4)
- Body: `govuk-body`, lead paragraph: `govuk-body-l`
- Never use `<b>` or `<i>` — use `<strong>` and `<em>` with GOV.UK classes where needed
- Captions above headings use `govuk-caption-l` inside or above the `<h1>`

### Forms

- Every form question is a page — one thing per page
- All forms use `method="POST"` with an action pointing to an `-answer` route
- Field names use kebab-case: `collection-route`, `producer-status`, etc.
- Always include a visible `<label>` or `fieldset > legend` for every input
- Use `govukRadios` for yes/no and multiple-choice questions
- Use `govukInput` for free-text; `govukTextarea` for long answers
- Use `govukButton({ text: "Continue" })` as the primary CTA — never "Submit" or "Next"
- Error handling: use `govukErrorSummary` at the top + `errorMessage` on the field

### Navigation

- Back links: set `{% set showBackLink = true %}` in `beforeContent` — do not hardcode `<a>` back links unless the destination is fixed
- Breadcrumbs: only on the first page of a journey or content pages, not deep in a form flow
- Do not use browser `history.back()` for back links in prototypes

### Colour and branding

- Never use custom colours — only GOV.UK colour palette variables
- Status tags use `govuk-tag` with colour modifiers: `govuk-tag--green`, `govuk-tag--yellow`, `govuk-tag--red`, `govuk-tag--blue`, `govuk-tag--grey`
- Do not add custom CSS unless it is genuinely impossible to achieve with Design System utilities

---

## GOV.UK Service Standard principles (applied to prototype decisions)

### 1 — Understand users and their needs
- Every screen must represent a real user need — do not add questions, steps, or pages speculatively
- If removing a question (e.g. because the answer is known from an earlier question), do so; do not ask users for information already collected

### 2 — Solve a whole problem
- Flow through the service must be end-to-end — no dead ends, every path must resolve
- Decision trees and diagrams must reflect the actual implemented flow, not an aspirational one

### 3 — Provide a joined-up experience
- Session data set in one part of the flow must be available and reused in later parts
- If an earlier answer makes a later question redundant, derive the answer programmatically — do not ask again

### 4 — Make the service simple to use
- Question wording must be plain English, specific, and unambiguous
- Hint text should clarify terms users may not know (e.g. "Widely collected means collected by at least 75% of local authorities")
- Avoid jargon; when technical terms are unavoidable, define them inline

### 5 — Make sure everyone can use the service
- All pages must be keyboard-navigable and screen-reader compatible
- Use semantic HTML: `<main>`, `<nav>`, `<section>`, `<h1>`–`<h6>` in order
- All images and diagrams must have descriptive `alt` text or `aria-label`; decorative elements use `aria-hidden="true"`
- Colour must never be the only means of conveying information

---

## Routing conventions

- GET routes render a view; POST routes process a form and redirect
- Route handlers for `v2` use the `v2Get` / `v2Post` helpers defined in `3r.js`
- POST handlers are named `<page-slug>-answer`
- Session keys use kebab-case and match the form field `name` attribute
- Redirect after POST — never render directly from a POST handler
- When an earlier answer makes a later question redundant, set the derived session key in the earlier POST handler

### Version structure

| Path prefix | Views folder | Route helpers |
|---|---|---|
| `/3r/pom/report-creator/v2/` | `3r/pom/report-creator/v2/` | `v2Get` / `v2Post` |
| `/3r/pom/report-creator/v3/` | `3r/pom/report-creator/v3/` | `v3Get` / `v3Post` |
| `/3r/pom/report-creator/v4/` | `3r/pom/report-creator/v4/` | `registerReportCreator(router, 'v4')` |
| `/3r/pom/report-creator/v5/` | `3r/pom/report-creator/v5/` | `registerReportCreator(router, 'v5')` |
| `/3r/pom/report-creator/` | `3r/pom/report-creator/` | direct `router.get/post` |

---

## Decision trees (Mermaid)

- Decision-tree pages live in the versioned folder (e.g. `v3/decision-tree.html`)
- Use Mermaid 10.x loaded from CDN
- `securityLevel: 'loose'` is required for click handlers to work
- Node prefixes must be unique per diagram (e.g. `F_` for full view, `S_` for small, `LA_` for large)
- Questions use diamond nodes `{...}`, outcomes use rounded `([...])`, states use rectangles `[...]`
- classDef colours: question = `#1d70b8`, outcome = `#00703c`, state = `#505a5f`, start = `#0b0c0c`, skip/error = `#d4351c`
- If a question is removed because its answer is derivable from an earlier question, update the diagram to show branching edge labels from the preceding node (e.g. `"Yes – widely collected at kerbside"`) rather than adding a question node

---

## File and naming conventions

- View files: kebab-case `.html` in the appropriate versioned folder
- Do not create `.njk` files — this project uses `.html` extensions for Nunjucks templates
- Avoid creating duplicate files (e.g. `decision-tree_1.html`) — edit in place
- Route action attributes must match the registered POST route exactly
- When copying a page from one version to another, update all internal links and form actions to the new version path
