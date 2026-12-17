---
name: jira-ticket-update
description: >
  Update Jira issue descriptions for this prototype (wording, prototype links,
  and screen screenshots). Use when the user asks to update, fix, or refresh a
  Jira ticket / card / issue description, attach or redo a prototype screenshot
  on a ticket, or fix ticket formatting (headings, underscores, image gaps).
  Cloud descriptions are edited via native ADF round-trip — not Markdown.
---

# jira-ticket-update

Update a Jira Cloud issue description for this project without corrupting
formatting. Snapshot first; change only what was asked; verify the result.

**Default path: native ADF.** Fetch the description as an Atlassian Document
Format document, edit that object, and write the same object back. Do **not**
use Markdown as an interchange for description updates (Markdown → ADF
conversion drops or mishandles media and reintroduces gaps).

## Before any write

1. Follow **jira-description-snapshot**: it fetches ADF and Markdown, writes
   a new `.jira-snapshots/{KEY}/` pair (`.json` + `.md`, same timestamp) only
   when the ADF differs from the latest snapshot, then proceed.
2. Work from the ADF `.json` (or a fresh `jira_get_issue` with
   `description_format=adf`). Do not rebuild the description from the
   snapshot `.md` or from exported Markdown / `adf_to_text`.

## ADF round-trip (required for description edits)

1. **Get** — `jira_get_issue` with `description_format=adf` (and fields that
   include `description`). The `description` value is a document:
   `{"type":"doc","version":1,"content":[…]}`.
2. **Edit** the document object in memory (or via a temp JSON file). Keep
   existing nodes you are not changing — especially `mediaSingle` /
   `mediaInline` — unless the user asked to remove or replace them.
3. **Put** — `jira_update_issue` with `fields` JSON whose `description` is
   that **ADF object** (not a Markdown string). Exact replace; no Markdown
   conversion. `replace_description_media` applies only to Markdown updates
   and is irrelevant on this path.
4. **Screenshots** — after the ADF text/structure is correct, place images
   with `jira_embed_attachment` (see below). Prefer that helper over hand-
   building media nodes unless you already have a Media Services UUID.

### Description formatting in ADF

Preserve the ticket's existing section order and wording unless the user asked
to change them.

#### Section titles — never introduce underscore italics

Cloud stores emphasis as ADF marks, not `**_Title_**` Markdown. When editing:

- Bold-only section labels → a paragraph (or heading) whose text has a
  `strong` mark only. Do **not** add `em` / italic marks around the title.
- Sections that host an embedded screenshot (needed for `after_heading`) →
  a real heading node, e.g. `{"type":"heading","attrs":{"level":2},"content":[…]}`
  with text `Design` / `Screen design`.
- Do **not** leave italic-only titles for screenshot sections —
  `jira_embed_attachment` / `after_heading` will miss them.
- Do **not** "fix" unrelated sections while doing a targeted change. If you
  must rewrite broadly, strip italic marks from section titles that should be
  bold-only or proper headings.

#### Underscores inside body text

Filenames like `pom_submission_error_report.csv` belong in a `code` mark (or
plain text without `em` marks) so Jira does not italicise underscore segments.

## Screenshots from the prototype

### Viewport width = container max-width (1020px)

GOV.UK `govuk-width-container` max-width here is **1020px**. Capture screenshots
from a browser window/viewport sized to that width so the shot matches the
designed layout (no wide empty right margin from a 1280px+ window).

1. Open the prototype URL with the query params that put the page in the
   intended state. Prefer **local** `http://localhost:3000/...` when the
   Heroku app is password-gated; the ticket's Prototype link still points at
   Heroku with the same query string.
2. Set the viewport to **1020×** (height enough to show the relevant UI) via
   CDP `Emulation.setDeviceMetricsOverride` with `width: 1020`,
   `deviceScaleFactor: 1`, `mobile: false`. Confirm with
   `Runtime.evaluate` that `window.innerWidth === 1020`.
3. Capture with CDP `Page.captureScreenshot` (`format: png`,
   `captureBeyondViewport: false`), then decode the base64 `data` into a PNG.
   Do **not** rely on `browser_take_screenshot` alone for the upload file —
   it often returns a 2× retina image (e.g. 2040px) even when CSS width is
   1020.
4. Save under `.jira-snapshots/{KEY}/` with a clear name, e.g.
   `{KEY}-awaiting-decision.png`.
5. Confirm image pixel width is **1020** (or very close) before uploading
   (`sips -g pixelWidth` on macOS).

### Embedding without gaps — required order

Do **not** put Markdown `![…](…)` into a description string and hope Cloud
turns it into media. That path creates empty paragraphs and broken wiki
errors. Use ADF for text, then the embed tool for media:

1. Ensure the ADF already has the screenshot section as a real heading node
   (`heading` level 2, text e.g. `Design` / `Screen design`) with **no**
   placeholder image paragraph under it.
2. Write that ADF with `jira_update_issue` (`fields.description` = ADF
   object) if text/structure changed.
3. Upload + embed with `jira_embed_attachment`:
   - `after_heading` = the section title text (e.g. `Design`)
   - `layout`: `align-start` (left-aligned; matches ticket preference)
   - Prefer a **new unique filename** when the issue already has older
     attachments with the same name (e.g. `{KEY}-design-awaiting-decision.png`).
     Wiki `renderedFields` can resolve same-named files to the oldest
     attachment id even when ADF points at the new media UUID.
   - `replace_same_filename: true` only helps when the prior embed used that
     exact filename; it does not fix older duplicate attachment files.
   - Prefer `attachments_base64` when the MCP host cannot read local paths
4. If an orphan remains (different filename, or still at the end), remove it
   with `jira_remove_description_media` (`filename` / `media_id`, or
   `remove_all` then re-embed once). Or edit the ADF to drop the media node
   and put the document back.
5. Confirm with `jira_get_issue`:
   - Prefer `description_format=adf` to verify heading + `mediaSingle` order
     and that no stray media nodes sit after the last section
   - Optionally `expand=renderedFields`: section titles without visible
     underscores; under the screenshot heading an `image-wrap` whose `img`
     attachment id matches the **new** upload; no empty `<p></p>` and no
     broken `!["…"]` error text around the image

## Targeted updates (links, copy)

- Change only the requested sentences/nodes in the ADF.
- Keep prototype links as ADF `link` marks (or equivalent link nodes) with
  the query string that reproduces the designed state.
- After the put, re-fetch ADF and confirm you did not reintroduce italic
  marks on section titles or drop unrelated media nodes.
- If the update also touches screenshots, still run the embed sequence above.

## Known failure modes (do not repeat)

| Symptom | Cause | Fix |
| --- | --- | --- |
| Gap under heading / under image | Updated via Markdown / left `![…](…)` interchange | ADF round-trip only; embed with `jira_embed_attachment` |
| Broken `!["file.png"]` in rendered HTML | Markdown image syntax on Cloud | Same |
| Image appears again after Acceptance criteria | Markdown update without replace, or ADF put that re-added old media | Put the intended ADF; `jira_remove_description_media` for orphans |
| `_Background_` / `_Acceptance criteria_` visible | Italic/`em` marks on titles | Bold/`strong` only, or a `heading` node |
| `after_heading` appends at end | Section was italic paragraph, not `heading` | Use a real heading node for embed targets |
| Wide empty margin in screenshot | Viewport wider than content | Capture at **1020px** CSS width via CDP |
| `browser_take_screenshot` file is 2040px | Retina/2× capture | Use CDP `Page.captureScreenshot`; verify `pixelWidth` |
| New shot uploads but rendered `img` is old | Duplicate attachment filename | Upload under a unique filename after cleaning orphans |
| Media vanished after "text-only" edit | Rebuilt description from Markdown export | Edit/preserve ADF nodes; never Markdown round-trip |

## Completion

Done when:

1. A snapshot was taken (or skipped as unchanged) before the write.
2. Requested content changes are on the live issue via an ADF put (not a
   Markdown description string).
3. Section titles have no italic/`em` wrappers that render as underscores.
4. Any new/redone screenshot is ~1020px wide, left-aligned under the right
   heading, without empty gap paragraphs above or below the image, and with no
   orphan image at the end of the description.
