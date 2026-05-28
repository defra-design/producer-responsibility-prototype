# Summary of Uploads Page

## Overview

This page allows users to review uploaded organisation files before submission. It's part of the producer registration journey.

## Page Title

"Check files and submit" (with "Error:" prefix when validation fails)

## Components

### Error Summary

Displays when `submitOrgFilesError` is true:
- **Error message:** "Select yes if you want to submit your members' organisation details"
- Links to the `#submitOrgFiles` radio button group

### Page Header

- **Caption:** `[Size] producer [YYYY] registration`
- **Heading:** "Check files and continue"
- **Description:** "You have uploaded new organisation details. You can now submit them."

### Files Uploaded Summary Card

A GOV.UK summary card displaying uploaded files in a table format with:

| Column | Description |
|--------|-------------|
| File name | Name of the uploaded file |
| Date uploaded | Timestamp of upload |
| Uploaded by | User who uploaded the file |
| Action | Download link |

**Example files shown:**
1. `orgdetails1.csv` - 10 October 2023, 2:00pm - John Smith
2. `branddetails1.csv` - 10 October 2023, 2:00pm - John Smith
3. `partnerdetails1.csv` - 10 October 2023, 2:00pm - John Smith

The card includes a "Change" action link to modify the uploaded files.

### Submission Form

**Question:** "Do you want to submit your members' organisation details?"

**Radio options:**
- Yes, I'd like to submit
- No, I don't want to do this right now

**Form action:** `/testing/submit-org-files` (POST)

## Layout

- Uses two-thirds column width (`govuk-grid-column-two-thirds`)
- Extends the testing layout (`/layouts/testing.html`)
- Includes back link via `before-content.njk`

## Data Dependencies

- `data.submitOrgFilesError` - Boolean to show/hide error state
- `version` - Used for including the before-content template

