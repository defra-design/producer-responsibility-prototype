# Views

Pages are Nunjucks `.html` files built from GOV.UK Frontend macros (`{% from "govuk/components/<name>/macro.njk" import govuk<Name> %}`). `/3r` pages extend `layouts/3r.html`; regulator pages extend `layouts/regulator.html`. Editing a `decision-tree.html`? Read `app/views/decision-trees.md`.

- **Component-only styling**: layout, spacing, typography and colour come from GOV.UK Frontend classes and macros. Add custom CSS only when no Design System class or component can produce the result.
- **Status tags**: `govuk-tag` with colour modifiers (`--green`, `--yellow`, `--red`, `--blue`, `--grey`), and tag text that carries the meaning on its own.
- **Question pages**: one question per page in a `govuk-grid-column-two-thirds` column, with a `govukButton` labelled "Continue" posting to `<page-slug>-answer`. Hint text defines terms a producer may not know (for example, "Widely collected means collected by at least 75% of local authorities"). Data-heavy pages (tables, diagrams) use `govuk-grid-column-full`.
- **Errors**: `govukErrorSummary` at the top of the page, `errorMessage` on the field, both shown when `data['error-<field-name>']` is set.
- **Back links**: set `{% set showBackLink = true %}` in `beforeContent`, then include `3r/includes/before-content.njk` (in the item-first report creator, the version's `includes/before-content.njk` includes it for you). The flag does nothing without the include, and the include links back with `history.back()`. For a known destination, use `govukBackLink({ text: "Back", href: "<url>" })` instead.
- **Breadcrumbs** belong on journey start pages and content pages; question pages deep in a form use a back link.

## v1-0-1 layouts (aligned with epr-packaging-submit-frontend)

- **Hub / browse pages** (dashboards, task lists, scheme-reg-details, report-packaging hub, history, email mockups, contents/index, obligations index/search/view, subsidiaries index, etc.) extend `layouts/v1-0-1.html`. That layout fills `govukHeader` with a GOV.UK header that includes Your profile and Sign out links (same placement/styling as the former One Login header, including the left border on Sign out; Your profile to `/3r/account-management`, logo and Sign out to `/v1-0-1`) when `GOVUKPrototypeKit.isDevelopment` or `isAuthenticated` (this layout defaults `isAuthenticated` to true), `govukServiceNavigation` (`govukLanguageNavigation` in `slots.end` aligned inline) and `headerEnd` (Prototype phase banner). Do **not** override `{% block header %}` — GOV.UK Frontend owns `<header class="govuk-template__header">`. `beforeContent` shows breadcrumbs (`showBreadcrumbs` or landing session flags) when they apply, otherwise the back link. Do **not** re-include `v1-0-1/includes/before-content.njk` or inline phase banners. `layouts/main.html` fills `govukHeader` and leaves `govukServiceNavigation` empty so the global `serviceName` does not render a service bar; journeys that need one override `govukServiceNavigation`.
- **Transactional / question pages** extend `layouts/form.html` (which extends `v1-0-1.html`). Prefer setting: `caption`, `heading`, `headingMode`, `headingSize`, `formAction`, `formMethod`, `buttonText`, `buttonClasses`, `backLinkHref` (and `showBackLink` / `backLinkText` when needed).
- **`headingMode`**:
  - `appHeading` (default when `heading` is set) — caption + h1 via `appHeading`
  - `legend` — caption only; page supplies the h1 via fieldset `isPageHeading` and `govuk-fieldset__legend--` + `headingSize`
  - `none` — neither caption nor appHeading (confirmations, panels); empty `{% block formButton %}`
- **Caption** comes from context / session (e.g. `{% set caption = data['reg-caption'] %}`). Do not output `govuk-caption-*` on the page when the layout owns it; do not invent a package-name default.
- Put fields in `{% block formContent %}`; the layout wraps a two-thirds `<form>` and default Continue in `{% block formButton %}`. Wide tables set `contentColumn = "full"`.
- Use **`backLinkHref`** (upstream name), not `backLinkUrl`.
- **Main spacing** matches upstream `app-main-wrapper`: 20px top, 15px bottom. Do not add `govuk-main-wrapper--l` or other padding on `<main>`.
- Shared heading macro: `components/heading/macro.njk` (`appHeading`). Fees browse pages on `layouts/fss.html` are left alone.
- `v1-0-1/includes/before-content.njk` is **deprecated** for page use — chrome lives in the layouts.
