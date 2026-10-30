# Views

Pages are Nunjucks `.html` files built from GOV.UK Frontend macros (`{% from "govuk/components/<name>/macro.njk" import govuk<Name> %}`). `/3r` pages extend `layouts/3r.html`; regulator pages extend `layouts/regulator.html`. Editing a `decision-tree.html`? Read `app/views/decision-trees.md`.

- **Component-only styling**: layout, spacing, typography and colour come from GOV.UK Frontend classes and macros. Add custom CSS only when no Design System class or component can produce the result.
- **Status tags**: `govuk-tag` with colour modifiers (`--green`, `--yellow`, `--red`, `--blue`, `--grey`), and tag text that carries the meaning on its own.
- **Question pages**: one question per page in a `govuk-grid-column-two-thirds` column, with a `govukButton` labelled "Continue" posting to `<page-slug>-answer`. Hint text defines terms a producer may not know (for example, "Widely collected means collected by at least 75% of local authorities"). Data-heavy pages (tables, diagrams) use `govuk-grid-column-full`.
- **Errors**: `govukErrorSummary` at the top of the page, `errorMessage` on the field, both shown when `data['error-<field-name>']` is set.
- **Back links**: set `{% set showBackLink = true %}` in `beforeContent`, then include `3r/includes/before-content.njk` (in the item-first report creator, the version's `includes/before-content.njk` includes it for you). The flag does nothing without the include, and the include links back with `history.back()`. For a known destination, use `govukBackLink({ text: "Back", href: "<url>" })` instead.
- **Breadcrumbs** belong on journey start pages and content pages; question pages deep in a form use a back link.
