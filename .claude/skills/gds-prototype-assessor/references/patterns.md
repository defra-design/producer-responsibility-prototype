# Patterns — what an assessor checks

Base URL: https://design-system.service.gov.uk/patterns/

## Contents
- Question pages
- Check answers
- Confirmation pages
- Start pages / entry points
- Complete multiple tasks (task list)
- Error messages and error summary
- Validation, edge states
- Interruption / "you cannot continue" pages
- Common question patterns (names, addresses, dates, email, phone, NI number, bank details)
- Page structure (all pages)

## Question pages — /patterns/question-pages/
- One thing per page. Several fields are fine only if they are one logical question (e.g. address, date of birth).
- Single-question pages: the label or legend **is** the page heading (`isPageHeading: true`, class `govuk-label--l` / `govuk-fieldset__legend--l`). No separate H1 repeating it.
- Page title matches the H1 / question, format: `[Question] – [Service name] – GOV.UK`.
- Back link at the top, in `beforeContent`, not a "Back" button at the bottom.
- One primary button, "Continue" unless the action is final.
- Don't pre-select answers or default radios.
- Don't put the question in a paragraph above the form with a vague heading like "Your details" when the page asks one thing.
- Hint text is short and helps answer; it is not the place for paragraphs of guidance (use content above the form or an interruption page instead).
- Ask why you are asking: if the answer isn't used, the question shouldn't exist (Service Manual: "Designing good questions").

## Check answers — /patterns/check-answers/
- Summary list, grouped with H2s if several sections.
- Every answer has a "Change" link with visually hidden text naming the item (`visuallyHiddenText`).
- Change returns the user to the question, then back to check answers (not through the rest of the flow) — note if routes don't do this.
- Declaration (if any) above the button; button "Accept and send" or a specific verb ("Submit application" is acceptable; "Submit" alone is weak).
- Prevent double-click on the final submit (`preventDoubleClick: true`).

## Confirmation pages — /patterns/confirmation-pages/
- Panel with clear outcome title and the reference number.
- "What happens next" — who does what, by when, how the user will hear.
- Don't make the reference the only thing the user can act on; tell them if they'll get an email.
- Link to feedback (/patterns/feedback/).

## Start pages — /patterns/start-using-a-service/
- On GOV.UK, not the service domain. In a prototype, a mock start page is fine but note where it will live.
- Start button uses `isStartButton: true` (arrow icon).
- Says who it's for, what you need, how long, what happens after.
- Service domains are noindex; GOV.UK start page is the entry point.

## Complete multiple tasks — /patterns/complete-multiple-tasks/
- Use the Task list component, not hand-built tables or summary lists.
- Statuses: use the documented ones ("Completed", "Incomplete", "Cannot start yet", "In progress" with tag colour as documented). Don't invent many statuses.
- Show overall progress ("You have completed X of Y sections").
- Task names describe the task ("Add organisation details"), and the whole row is the link.

## Error messages — /components/error-message/ and /components/error-summary/
- Error summary at top of main content, focused on load, links to each field.
- Inline error message on each field; summary and inline text match.
- `<title>` prefixed with "Error: ".
- Message says what to do: "Enter your full name", "Select yes if you are the approved person". Not "Invalid", "Required", "This field cannot be blank".
- Follow the component's specific error templates where they exist (dates, radios, checkboxes, file upload).

## Interruption and "cannot continue" pages
- Explain why the user can't continue and what they can do instead. No dead ends.
- Interruption (blue panel) only for exceptional "stop and read" moments; not a general layout.

## Common question patterns
- **Names** /patterns/names/ — prefer a single "Full name" field unless separate parts are genuinely needed; `autocomplete="name"`; `spellcheck: false`.
- **Addresses** /patterns/addresses/ — multiple fields with autocomplete tokens, or a postcode lookup with manual entry fallback; don't make postcode a hard gate.
- **Dates** /patterns/dates/ — Date input with day/month/year fields and an example hint ("For example, 27 3 2007"); no date pickers for memorable dates.
- **Email** /patterns/email-addresses/ — `type="email"`, `autocomplete="email"`, `spellcheck: false`; don't ask to type it twice.
- **Phone** /patterns/telephone-numbers/ — `type="tel"`, `autocomplete="tel"`; accept international formats.
- **Organisation / company numbers** — no core pattern; use a text input with a fixed-width class and a hint saying where to find it. Note it as "not covered by guidance".
- **Equality info, passwords, payment, bank details** — specialist patterns; check the page if relevant.

## Page structure (all pages)
- One H1. Logical heading order. No skipped levels for styling (use classes, not heading levels, to change size).
- Content in `govuk-grid-column-two-thirds` for readable line length unless the page needs full width (tables, dashboards).
- Phase banner (alpha/beta) beneath the header for non-live services.
- Header: GOV.UK logo; service name and navigation via the Service navigation component (Frontend v6+).
- Footer present; links appropriate to the service.
