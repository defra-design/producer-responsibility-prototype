# Accessibility — page-level WCAG 2.2 AA checks

The legal and Service Standard bar is WCAG 2.2 AA (Service Standard point 5; Public Sector Bodies Accessibility Regulations). A page review can't replace an audit or testing with assistive technology users — say so in "Not assessed" where relevant.

Service Manual: https://www.gov.uk/service-manual/helping-people-to-use-your-service/understanding-wcag

## Checks you can make from template or rendered page
- **1.1.1 Non-text content** — images have meaningful alt or empty alt if decorative.
- **1.3.1 Info and relationships** — fieldsets/legends group related inputs; labels programmatically tied to inputs (`for`/`id`); headings are real headings; tables use `th` and captions.
- **1.3.5 Identify input purpose** — `autocomplete` on personal data fields (name, email, tel, address parts).
- **1.4.1 Use of colour** — status not conveyed by colour alone (tags need text).
- **1.4.3 / 1.4.11 Contrast** — custom colours or overridden styles; core components pass.
- **1.4.10 Reflow / 1.4.4 Resize** — fixed widths or custom layout that would break at 320px / 400% zoom.
- **2.1.1 Keyboard** — custom interactive elements (divs with click handlers, hand-built toggles).
- **2.4.2 Page titled** — unique, descriptive `<title>`.
- **2.4.4 Link purpose** — link text meaningful out of context; Change links have visually hidden context.
- **2.4.6 Headings and labels** — descriptive.
- **2.4.11 Focus not obscured (minimum)** — sticky headers/footers or overlays covering focused elements.
- **2.5.3 Label in name** — visible label text included in the accessible name.
- **2.5.8 Target size (minimum)** — custom small links/icons under 24×24px.
- **3.2.2 On input** — no auto-submit on select/radio change.
- **3.2.6 Consistent help** — help/contact links appear in the same place across pages.
- **3.3.1 / 3.3.3 Error identification and suggestion** — errors identified in text with a fix (error summary + inline).
- **3.3.2 Labels or instructions** — format expectations stated (dates, references).
- **3.3.7 Redundant entry** — information already given in the journey isn't asked again (pre-fill or skip). Strongly relevant to "ask once" work.
- **3.3.8 Accessible authentication (minimum)** — no cognitive tests to sign in; allow paste and password managers.
- **4.1.2 Name, role, value** — custom widgets expose state (expanded/collapsed, selected).

## Prototype-specific
- Hidden content revealed by JavaScript that isn't a Design System component — check it works without a mouse.
- Timeouts — if the journey has one, it must warn and allow extension (Timeout warning is not a core component; check what's used).
- PDFs or downloads as the only route to information → flag.
