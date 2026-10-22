# Reading a GOV.UK Prototype Kit project

Use when you have access to the project files, not just a pasted page.

## Where things live (kit v13+)

| What | Where |
|---|---|
| Pages | `app/views/**/*.html` (Nunjucks) |
| Layout | `app/views/layouts/main.html` → usually extends `govuk-prototype-kit/layouts/govuk-branded.njk` |
| Routes / branching | `app/routes.js`, sometimes split into `app/routes/*.js` |
| Default session data | `app/data/session-data-defaults.js` |
| Service name, config | `app/config.json` (`serviceName`) |
| Versions | `package.json` → `govuk-prototype-kit`, `govuk-frontend`, plus any plugins (e.g. `@hmcts/frontend`, `@x-govuk/govuk-prototype-components`) |

Older kits (v12 and earlier) have a different structure (`app/views/layout.html`, `app/routes.js` with `router`). Note the version; don't mark a kit version as a page finding unless it affects what users see (e.g. pre-brand-refresh frontend).

## What to look for in a page template

- `{% extends %}` — which layout, and whether `pageTitle` / `{% block pageTitle %}` is set.
- `{% block beforeContent %}` — back link, phase banner, breadcrumbs.
- Macro calls and their options: `isPageHeading`, `classes` on legend/label, `hint`, `errorMessage`, `autocomplete`, `spellcheck`, `inputmode`, `fieldset.legend`.
- `value` / `checked` / `items` populated from `data['...']` — fine for prototypes; check pre-filled values aren't misleading to participants.
- Form `action` and `method="post"`; matching route in `routes.js`.
- Any raw HTML imitating a component (hand-built radios, tags, buttons) — usually a finding.
- Custom CSS in `app/assets/sass/` that overrides Design System styles.

## What to look for in routes

- Does a POST handler exist for this page, and does branching match the content (e.g. "No" actually goes somewhere defined)?
- Is there any validation? If none, error states are not prototyped — record under "Questions an assessor would ask", not as a defect of the design.
- Dead ends: a branch that redirects to a page that doesn't exist.

## Plugins

Pages may use components from plugins (MOJ, HMRC, HMCTS, x-govuk). These are legitimate but are not the GOV.UK Design System. Assess them against their own guidance where you know it, and ask whether a core component would do the job.
