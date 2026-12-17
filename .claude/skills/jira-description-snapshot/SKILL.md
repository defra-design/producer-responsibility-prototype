---
name: jira-description-snapshot
description: >
  Snapshot a Jira issue description into `.jira-snapshots/` before changing
  the ticket. Use when about to update, edit, or rewrite a Jira issue
  description (including attaching screenshots into the description), or when
  the user asks to snapshot / archive a ticket description. Stores raw Cloud
  ADF JSON alongside a Markdown export of the same description.
---

# jira-description-snapshot

Take a local, gitignored snapshot of a Jira issue's description **before**
changing that ticket. Keep a new pair of files only when the description
differs from the previous snapshot.

## Layout

- Root folder: `.jira-snapshots/` (gitignored; create it if missing).
- Per issue: `.jira-snapshots/{ISSUE-KEY}/`
- Each snapshot is a **pair** sharing one UTC timestamp:
  - `{ISSUE-KEY}-description-{UTC-TIMESTAMP}.json` — raw ADF document
  - `{ISSUE-KEY}-description-{UTC-TIMESTAMP}.md` — Markdown/text export
- Timestamp format: `YYYY-MM-DDTHHMMSSZ` from `date -u +"%Y-%m-%dT%H%M%SZ"`
  taken at the moment the files are written.

Example:

```
.jira-snapshots/SUB-467/SUB-467-description-2026-12-17T092752Z.json
.jira-snapshots/SUB-467/SUB-467-description-2026-12-17T092752Z.md
```

Always write **both** when taking a new snapshot. The `.json` is the
authoritative backup for ADF round-trips (**jira-ticket-update**). The `.md`
is for humans and quick diffs.

Legacy runs may have only `.md` or only `.json`. Treat a timestamp as complete
only when both exist; when comparing for “unchanged”, prefer the latest
`.json`. Do not treat a lone legacy `.md` as the live structure when ADF is
available.

## Steps

1. **Fetch twice (or once each format)** from the same issue:
   - ADF: `jira_get_issue` with `description_format=adf`, fields at least
     `description`. Use the returned `description` object exactly — the
     native ADF document (`type`/`version`/`content`), not rendered HTML.
     If this call omits `description` (or returns a non-document), **stop**:
     do not write a snapshot pair from Markdown alone, and do not start a
     description edit. Ask the user before any Markdown-only workaround
     (see **jira-ticket-update** “If ADF is unavailable”).
   - Markdown: `jira_get_issue` with default `description_format=text` (or
     omit it), fields at least `description`. Use the returned `description`
     string exactly — the Markdown/text export, not rendered HTML.
   Prefer two calls so each payload is untouched. If you already have ADF
   from the first call, still fetch text separately; do not invent Markdown
   by hand from the ADF.
2. **Locate previous**: list `.jira-snapshots/{ISSUE-KEY}/` for
   `{ISSUE-KEY}-description-*.json`. Sort by filename (timestamps sort
   chronologically). The latest `.json` is the previous ADF snapshot. Note
   whether a matching `.md` exists for that same timestamp.
3. **Compare**: canonicalise current vs previous ADF as compact JSON (parsed
   structures or `jq -c` / equivalent so whitespace does not create false
   diffs). If a previous `.json` exists and matches the current ADF, **stop**.
   Do not write new files. Report that the description is unchanged.
   (Do not use Markdown equality alone — media nodes can change without a
   useful Markdown diff.)
4. **Write** only when there is no previous ADF snapshot, or the ADF
   document differs. Use one shared UTC timestamp for both files:
   - `.json` — ADF only, pretty-printed with 2-space indent; no wrapper YAML,
     no metadata header, no trailing commentary.
   - `.md` — Markdown/text description alone; no wrapper YAML, no metadata
     header, no trailing commentary. Preserve exact characters (including
     non-breaking spaces).
5. **Confirm** `.jira-snapshots/` is listed in the project `.gitignore`. Add
   it if missing.
6. **Then** proceed with the ticket change the user asked for (for
   description edits, **jira-ticket-update** continues on the ADF path using
   the `.json`, not the `.md`).

## Embedding screenshots (Jira Cloud)

For full ticket update rules (1020px viewport, ADF round-trip, no heading
gaps, no italic section titles), use **jira-ticket-update**. Snapshot-only
reminder:

Do not snapshot-then-rewrite via the `.md` file. After the snapshot:

1. Prefer **jira-ticket-update** when changing description content or
   screenshots (ADF get → edit → ADF put).
2. Embed with `jira_embed_attachment` (`after_heading`, `layout: align-start`,
   `replace_same_filename: true` when re-placing). Do not leave Markdown
   `![…](…)` placeholders under the heading.
3. Screenshot sections need a real ADF `heading` node (e.g. level 2 text
   `Screen design`), not an italic paragraph, or `after_heading` misses and
   appends at the end.
4. Confirm via `jira_get_issue` with `description_format=adf` (and optionally
   `expand=renderedFields`) that the image sits under the intended heading
   with no empty gap paragraphs.

## Completion

Done when either (a) a new snapshot pair (`.json` + `.md`, same timestamp)
exists and the ADF differs from the previous `.json`, or (b) comparison found
no ADF change and no files were written. In both cases, say which paths were
written or that the snapshot was skipped. When the change included a
screenshot embed, also confirm placement under the heading in ADF (and
rendered HTML if checked).
