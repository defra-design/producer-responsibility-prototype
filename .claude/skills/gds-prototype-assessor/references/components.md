# Components — common misuses

Base URL: https://design-system.service.gov.uk/components/
Each line: component → what an assessor typically flags. Fetch the live page before asserting anything you aren't sure is current.

## Form controls
- **Radios** — legend as page heading on single-question pages; no pre-selection; "or" divider before a "None / I don't know" option; conditional reveals only for one or two simple follow-ups; inline radios only for two short options (Yes/No); more than ~10 options suggests a different approach.
- **Checkboxes** — "Select all that apply" hint; exclusive "None" option uses `behaviour: "exclusive"`; don't use a single checkbox for a declaration where a button press would do (or vice versa — check what the declaration pattern needs).
- **Text input** — width class matched to expected answer (`govuk-input--width-10`, `--width-5` etc.); correct `autocomplete`; `spellcheck: false` for names, emails, codes; numbers use `inputmode: "numeric"` with `type: "text"`, not `type="number"`; prefix/suffix for units/currency; no placeholder text.
- **Textarea / Character count** — use Character count if there's a limit; say the limit; don't limit without reason.
- **Date input** — three fields, example hint, error highlighting only the wrong field.
- **Select** — last resort; radios or autocomplete preferred for most cases.
- **File upload** — say accepted formats and max size; error templates for type/size.
- **Password input** — use the component (show/hide), not a plain input.
- **Fieldset** — groups related inputs; legend required; don't nest fieldsets without good reason.

## Buttons and navigation
- **Button** — one primary per page; secondary for alternatives; warning only for destructive actions; start button only on start pages; `preventDoubleClick` on final submissions. Links styled as buttons only when they navigate to the next step without submitting.
- **Back link** — top of page in `beforeContent`; text "Back".
- **Breadcrumbs** — for navigational (non-transactional) pages; not in a linear form journey.
- **Service navigation** — service name and top-level nav (Frontend v5.x+, required approach in v6).
- **Pagination** — for lists/search results, not for form steps.
- **Skip link** — present (layout provides it); check custom layouts haven't removed it.

## Content containers
- **Panel** — confirmation pages only; not for general emphasis.
- **Notification banner** — status/updates the user didn't ask for, or success after an action; one per page; not for errors (use error summary).
- **Warning text** — legal or safety consequences; short.
- **Inset text** — quoting or differentiating a block of content; overused as a "callout" — flag if it holds the key instruction.
- **Details** — for help some users need; don't hide essential information in it.
- **Accordion** — users need several sections, not a linear read; don't use for form steps or to shorten a long page artificially.
- **Tabs** — for switching between related views users don't need to compare; not on question pages.
- **Summary list** — key/value display; actions with visually hidden text; don't use for tables of many columns.
- **Table** — tabular data only; caption; numeric columns right-aligned with `format: "numeric"`.
- **Tag** — status only, not interactive; don't use colour alone to carry meaning; keep the set of statuses small and consistent.
- **Task list** — for complete-multiple-tasks; whole row clickable; statuses as documented.

## Page furniture
- **Phase banner** — alpha/beta with feedback link.
- **Cookie banner** — needed if non-essential cookies are set (prototypes usually don't).
- **Exit this page** — only for services where users may be at risk (e.g. domestic abuse); flag if used without that need.
- **Header / Footer** — refreshed brand in v6; don't hand-build.

## General flags
- Hand-built HTML that imitates a component → use the macro (accessibility and future upgrades come with it).
- Component from a plugin/other design system when a core component does the job → ask why.
- Overridden styles (colours, fonts, spacing) via custom CSS → ask what need justified it.
- Custom component with no core equivalent → not wrong, but ask what research supports it and whether it's been raised with the Design System community backlog.
