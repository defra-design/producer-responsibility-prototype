# Cursor IDE Lint Rules: UK Government Services
# GOV.UK Design System & GDS Service Standard
# Lighter version: non-critical items as warnings

# 1. User Needs
rule:
  id: user-need
  description: "Page should map to a defined user need from the service assessment."
  level: warning
  check: |
    "Confirm page supports a clear user story or task."
  fail-message: "Consider clarifying the user need addressed by this page."

# 2. GOV.UK Content Style
rule:
  id: govuk-style
  description: "Content should follow GOV.UK style guide."
  level: warning
  check: |
    "Plain English, active voice, 8th-grade reading level. Expand acronyms."
  fail-message: "Check content for passive voice, jargon, or unexplained acronyms."

# 3. GOV.UK Components
rule:
  id: govuk-components
  description: "Prefer GOV.UK Design System components."
  level: warning
  check: |
    "Avoid custom components unless justified."
  fail-message: "Custom UI components detected. Consider using GOV.UK components."

# 4. Accessibility (WCAG 2.2 AA)
rule:
  id: accessibility
  description: "Accessibility violations must be addressed."
  level: error
  check: |
    "Semantic HTML, labels, keyboard navigation, color contrast, error linking."
  fail-message: "Accessibility issue detected."

# 5. One Primary Task
rule:
  id: primary-task
  description: "Page should have a single primary CTA."
  level: error
  check: |
    "Only one primary GOV.UK button per page. Secondary actions as text links."
  fail-message: "Multiple primary actions found."

# 6. Forms & Data Collection
rule:
  id: forms
  description: "Forms should ask only necessary information and follow patterns."
  level: warning
  check: |
    "Split long forms, provide hints, preserve input on error."
  fail-message: "Form design could be simplified or clarified."

# 7. Error Handling
rule:
  id: errors
  description: "Use GOV.UK error summary and inline patterns."
  level: error
  check: |
    "Human-readable messages, linked to fields, focus on summary."
  fail-message: "Errors do not follow GOV.UK patterns."

# 8. Mobile & Low-Bandwidth
rule:
  id: mobile-first
  description: "Ensure mobile and low-bandwidth usability."
  level: warning
  check: |
    "Check touch targets, hover-only interactions, JS dependency."
  fail-message: "Page may perform poorly on mobile or low-bandwidth."

# 9. Performance
rule:
  id: performance
  description: "Page should be optimized for speed."
  level: warning
  check: |
    "Minimize JS, optimize images, no autoplay media."
  fail-message: "Page performance could be improved."

# 10. Trust & Transparency
rule:
  id: trust
  description: "Users should know they are on GOV.UK and how data is used."
  level: warning
  check: |
    "Use GOV.UK header/footer, explain data handling, privacy links."
  fail-message: "Trust signals could be improved."

# 11. Analytics
rule:
  id: analytics
  description: "Analytics should track outcomes, not vanity metrics."
  level: warning
  check: |
    "Track completion, errors, abandonment; avoid personal data capture."
  fail-message: "Analytics setup could better focus on user outcomes."

# 12. Content Ownership & Lifecycle
rule:
  id: content-lifecycle
  description: "Pages should have owners and review plans."
  level: warning
  check: |
    "Confirm content owner, review schedule, remove outdated content."
  fail-message: "Content ownership or review plan may be missing."

# 13. Design for Stress
rule:
  id: stress-design
  description: "Design should consider anxious or rushed users."
  level: warning
  check: |
    "Calm layout, reassuring copy, clear next steps, recovery options."
  fail-message: "Consider adjusting design for user stress."

# 14. Hard Stops
rule:
  id: hard-stop
  description: "Critical violations (accessibility, primary task, personal data) remain errors."
  level: error
  check: |
    "No non-GOV.UK components, accessibility failures, multiple primary CTAs, unexplained personal data."
  fail-message: "Critical rule violation detected."
