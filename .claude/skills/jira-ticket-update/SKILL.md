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

**Surgical edits only.** Change only the nodes the user asked to change
(wording, links, screenshot, a named section). Do **not** reformat, rewrite,
normalise, or "tidy" any other text, marks, headings, lists, or media. Unrelated
sections must round-trip byte-for-byte (same ADF nodes) aside from unavoidable
API noise. Do not strip italics, rewrap titles, renumber lists, or restyle
body copy unless that was explicitly requested.

**Required path: native ADF.** Fetch the description as an Atlassian Document
Format document, edit that object, and write the same object back. Do **not**
use Markdown as an interchange for description updates (Markdown → ADF
conversion drops or mishandles media and reintroduces gaps).

**No silent Markdown fallback.** If `jira_get_issue` with
`description_format=adf` returns no `description` document (or the ADF put
path is otherwise unavailable), **stop and ask the user** before any
Markdown / wiki / text-only description update. Do not proceed with
`jira_update_issue` using a Markdown `description` string unless the user
explicitly approves that alternative for this change.

## Before any write

1. Follow **jira-description-snapshot**: it fetches ADF and Markdown, writes
   a new `.jira-snapshots/{KEY}/` pair (`.json` + `.md`, same timestamp) only
   when the ADF differs from the latest snapshot, then proceed. If ADF cannot
   be fetched, stop and ask the user (do not snapshot-and-edit from `.md`
   alone).
2. Work from the ADF `.json` (or a fresh `jira_get_issue` with
   `description_format=adf`). Do not rebuild the description from the
   snapshot `.md` or from exported Markdown / `adf_to_text`.

## ADF round-trip (required for description edits)

1. **Get** — `jira_get_issue` with `description_format=adf` (and fields that
   include `description`). The `description` value is a document:
   `{"type":"doc","version":1,"content":[…]}`.
2. **Edit** the document object in memory (or via a temp JSON file). Keep
   existing nodes you are not changing — wording, marks, lists, and
   especially `mediaSingle` / `mediaInline` — unless the user asked to remove
   or replace them. Prefer patching the smallest subtree (one paragraph, one
   heading, one media node) over rebuilding the document.
3. **Put** — `jira_update_issue` with `fields` JSON whose `description` is
   that **ADF object** (not a Markdown string). Exact replace; no Markdown
   conversion. `replace_description_media` applies only to Markdown updates
   and is irrelevant on this path.
4. **Screenshots** — after the ADF text/structure is correct, place images
   with `jira_embed_attachment` (see below). Prefer that helper over hand-
   building media nodes unless you already have a Media Services UUID.
   **Always left-align** images (`align-start`); never leave the tool default
   of `center`.

### Description formatting in ADF

Preserve the ticket's existing section order, wording, marks, and node types
unless the user asked to change them. Formatting rules below apply only to
nodes you are already editing (or to a brand-new section you were asked to
add) — never as a reason to touch the rest of the description.

#### Section titles — never introduce underscore italics

Cloud stores emphasis as ADF marks, not `**_Title_**` Markdown. When editing
a title (or adding one) that is in scope:

- Bold-only section labels → a paragraph (or heading) whose text has a
  `strong` mark only. Do **not** add `em` / italic marks around the title.
- Sections that host an embedded screenshot (needed for `after_heading`) →
  a real heading node, e.g. `{"type":"heading","attrs":{"level":2},"content":[…]}`
  with text `Design` / `Screen design`.
- Do **not** leave italic-only titles on screenshot sections you are
  embedding under — `jira_embed_attachment` / `after_heading` will miss them.
  If that section is already a working heading, leave it alone.
- Do **not** "fix" unrelated section titles, italics, or spacing while doing
  a targeted change. Out-of-scope underscore/italic issues stay unless the
  user asked to clean them up.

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
   - **`layout`: `align-start` (required — left-aligned).** Do not omit this
     param; the tool default is `center`. When hand-building a `mediaSingle`
     node in ADF instead, set `"attrs": {"layout": "align-start"}` the same way.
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
   - Prefer `description_format=adf` to verify heading + `mediaSingle` order,
     `mediaSingle.attrs.layout === "align-start"`, and that no stray media
     nodes sit after the last section
   - Optionally `expand=renderedFields`: section titles without visible
     underscores; under the screenshot heading an `image-wrap` whose `img`
     attachment id matches the **new** upload; no empty `<p></p>` and no
     broken `!["…"]` error text around the image

## Targeted updates (links, copy)

- Change only the requested sentences/nodes in the ADF.
- Keep prototype links as ADF `link` marks (or equivalent link nodes) with
  the query string that reproduces the designed state.
- After the put, re-fetch ADF and confirm: (1) only the requested nodes
  differ from the pre-edit snapshot; (2) you did not drop unrelated media;
  (3) you did not alter marks/wording on out-of-scope sections.
- If the update also touches screenshots, still run the embed sequence above
  — but still without rewriting surrounding copy.

## If ADF is unavailable

1. Do **not** fall back to a Markdown description update on your own.
2. Tell the user that the ADF get/put path failed (include the issue key and
   what came back — e.g. missing `description` on `description_format=adf`).
3. Ask whether they want you to use the Markdown alternative for this
   change anyway. Wait for an explicit yes before any Markdown put.
4. If they decline, stop. Optionally help diagnose the MCP/server ADF path.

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
| Image centred in description | Omitted `layout` on embed (defaults to `center`) or ADF `mediaSingle` used `center` | Always set `layout: align-start` / `"attrs": {"layout": "align-start"}` |
| Media vanished after "text-only" edit | Rebuilt description from Markdown export | Edit/preserve ADF nodes; never Markdown round-trip |
| Unrelated wording/formatting changed | Rebuilt whole description or "tidied" while editing | Patch only in-scope nodes; diff against snapshot |

## Completion

Done when:

1. A snapshot was taken (or skipped as unchanged) before the write.
2. Requested content changes are on the live issue via an ADF put (not a
   Markdown description string).
3. Out-of-scope sections match the pre-edit snapshot (no drive-by reformat).
   Title italic/`em` cleanup applies only if that title was in scope or the
   user asked for a formatting fix.
4. Any new/redone screenshot is ~1020px wide, left-aligned under the right
   heading, without empty gap paragraphs above or below the image, and with no
   orphan image at the end of the description.
