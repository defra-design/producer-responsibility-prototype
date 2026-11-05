# Routes

`app/routes.js` mounts `/v2`, `/v1-0-0`, `/v1-0-1`, `/testing`, `/3r` and `/defra-id`, each to the router file of the same name. Replatforming work is under `/v1-0-1` (iteration of `/v1-0-0`); `/3r` (`3r.js`) holds earlier journeys. Views mirror URLs: `/3r/<path>` renders `app/views/3r/<path>.html`.

## `/3r` areas

| URL | Router | Notes |
|---|---|---|
| `/3r/pom` | `report-creator-item-first.js` (v5) | Live entry to the packaging (POM) report creator |
| `/3r/pom/report-creator/v4`, `/v5` | `report-creator-item-first.js` | Item-first flow; one module registered per tag |
| `/3r/pom/report-creator/v6` | `pom-report-cascade.js` | Cascade (matrix) flow, entered when the dashboard is opened with `?pomFlow=v6` |
| `/3r/pom/report-creator/v2`, `/v3` | `3r.js` | Earlier flows, using `v2Get`/`v2Post` and `v3Get`/`v3Post` |
| `/3r/pom/report-creator` | `3r.js` | Unversioned baseline |
| `/3r/check-if-my-business-needs-to-register-for-epr/v1`–`v4` | `3r.js` | Registration eligibility checker |
| `/3r/check-packaging-reporting/v1`–`v2` | `3r.js` | Packaging reporting checker |
| `/3r/regulator`, `/3r/regulator/v2` | `regulator.js`, `regulator-v2.js` | Regulator cases, submissions, obligations, payments |
| `/3r/obligations`, `/3r/enrolment` | `3r.js` | Recycling obligations; organisation enrolment |

**Eligibility checker routes**: the pages render at `/3r/check-if-my-business-needs-to-register-for-epr/vN/<page>`, but their POST handlers are registered at `/3r/check-registration/vN/<page>-answer`. Form actions point at the `check-registration` path.

## Route helpers

- **`v2Get(path, viewName?)` / `v3Get`** register a GET that renders `3r/pom/report-creator/v2/<viewName or path>`; **`v2Post(path, fn)` / `v3Post`** register a POST at that version's path. In v3, opening a page with `?return=summary` sets `v3-return-to-summary`, and POST handlers then return to `result-summary`.
- **Item-first flow** (`report-creator-item-first.js`): `registerReportCreator(router, tag)` registers the same handlers for each tag (`v4`, `v5`). Views sit in sub-folders, and the `v4ViewFolders` map gives each page slug its folder, so a new page needs an entry there. v5 URLs include the folder (`/v5/packaging-type/reusable`); v4 URLs are flat (`/v4/reusable`). Build URLs with `v4Href(slug)` and routes with `v4Route(slug)`. Behaviour that differs between versions branches on `tag === 'v5'`.
- **New item-first version**: copy the latest views folder to the new tag, call `registerReportCreator(router, '<tag>')` at the bottom of `3r.js`, and add any `tag ===` branches the new version needs.
