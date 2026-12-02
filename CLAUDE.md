# Producer responsibility prototype

GOV.UK Prototype Kit 13 prototype of Defra's producer responsibility services (Packaging EPR, DWT and related), built on GOV.UK Frontend 5. Nunjucks views live in `app/views/`, Express routes in `app/routes/`. Run `npm run dev` and open http://localhost:3000.

Read before editing:

- **Routes** (`app/routes/`): `app/routes/CLAUDE.md`, which maps every URL area to its router, version and view folder.
- **Views** (`app/views/`): `app/views/CLAUDE.md` (including v1-0-1 `layouts/form.html` and `layouts/v1-0-1.html` — see `app/views/AGENTS.md`).
- **Decision-tree pages** (`decision-tree.html`): `app/views/decision-trees.md`.

## Conventions across the whole prototype

- **Versions**: each iteration of a journey is a new version folder (`v1`, `v2`, …) with its own routes; earlier versions stay working as user research references. When copying a page into a new version, repoint every link, form `action` and redirect at the new version path.
- **Post/Redirect/Get**: a form page posts to `<page-slug>-answer`; the handler reads `req.session.data`, then redirects to the next page.
- **Session keys** are kebab-case and equal to the field's `name` attribute, so answers flow between pages and versions without mapping.
- **Ask once**: when an earlier answer determines a later one, set the derived session key in the earlier POST handler and route past the later page.
- **Validation toggle**: validation runs only when the prototype setting is on (`errorValidation === 'on'`, set via `POST /3r/prototype-settings/error-validation`). In the handler: `if (isValidationEnabled(request) && !answer)`, set `error-<field-name>` to `true` and redirect back to the question; on success, set it to `false`. The view reads `data['error-<field-name>']` to show the error summary, field error and "Error: " title prefix.
- **Files**: edit pages in place; each page is one `.html` file (no `_1` or `-copy` duplicates). Shared partials are `.njk` files in an `includes/` folder.
