# Keyboard Navigation Test Record

- **Date:** Q4 2026 — 2026/10/31
- **Browser/OS:** Edge 156.0.4314.42 / Windows 11
- **Assistive tech during run:** NVDA 2026.03.02
- **Tester:** Robert
- **Instance:** Production

## Method

All journeys completed with keyboard only (mouse unplugged or parked).
NVDA active throughout to catch focus announcements as well as visual focus.
Expected behavior below is drawn from the implemented design (Common.js /
Common.css); the Observed column is recorded during the run.

## Journeys

### Journey 1 — Skip links (first tab stops, every page)
Starting point: homepage, focus nowhere.

| # | Key sequence | Expected | Observed |
|---|---|---|---|
| 1 | Tab (once) | "Skip to main content" link appears, receives focus | [ ] Pass / Fail |
| 2 | Tab (again, on guide page with TOC) | "Skip to contents list" appears as second skip link | [ ] Pass / Fail |
| 3 | Enter on "Skip to main content" | Focus moves INTO #mw-content-text (tabbing continues inside content), not merely scrolled | [ ] Pass / Fail |
| 4 | Shift+Tab | Returns focus to the skip-link (targets hold tabindex="-1") | [ ] Pass / Fail |
| 5 | Resize below 767px | TOC skip link disappears (contents list is hidden on phones — designed) | [ ] Pass / Fail |

### Journey 2 — Header, search, and category navigation
Homepage → search → open a guide page.

| # | Key sequence | Expected | Observed |
|---|---|---|---|
| 1 | Tab through header | Search input focusable, visible :focus-visible ring (3px, #0066cc) at every stop | [ ] Pass / Fail |
| 2 | Type query, Enter | Lands on search results; NVDA announces results page | [ ] Pass / Fail |
| 3 | Tab to first result link | Link text read in full by NVDA; no raw-wikitext fragments in snippets | [ ] Pass / Fail |
| 4 | Follow a result → guide page | Page loads; first Tab on the guide page hits the skip links again | [ ] Pass / Fail |

### Journey 3 — Guide-page controls (TOC accordion, PDF split button, back-to-top)
On a guide page with a multi-level TOC.

| # | Key sequence | Expected | Observed |
|---|---|---|---|
| 1 | Tab to TOC chapter link, then adjacent toggle | Toggle is a separate native <button> — NOT nested inside the link; both reachable independently | [ ] Pass / Fail |
| 2 | Enter / Space on toggle | Sub-list expands; aria-expanded flips to "true"; NVDA announces expanded/collapsed | [ ] Pass / Fail |
| 3 | Escape / Tab away, re-toggle | aria-expanded reflects state on every change | [ ] Pass / Fail |
| 4 | Tab to PDF caret button | Button announces "Choose the PDF language" (aria-label), aria-haspopup, focus ring visible | [ ] Pass / Fail |
| 5 | ArrowDown on caret | Menu opens; focus lands INSIDE menu on current language item | [ ] Pass / Fail |
| 6 | ArrowUp / ArrowDown / Home / End | Roves through items without wrapping off the ends; each announced | [ ] Pass / Fail |
| 7 | Escape | Menu closes AND focus returns to the caret button (not lost to body) | [ ] Pass / Fail |
| 8 | Tab from open menu | Menu closes; tab continues logically | [ ] Pass / Fail |
| 9 | Scroll page down with arrow keys, Tab | Back-to-top button appears; is reachable; Enter activates | [ ] Pass / Fail |
| 10 | Activate back-to-top | Focus lands on the page heading (#firstHeading, tabindex="-1"), announced by NVDA | [ ] Pass / Fail |
| 11 | Scroll back up while button is focused | Button hides but focus is transferred to page heading, never dropped | [ ] Pass / Fail |

### Journey 4 — Mobile Contents bar (375px viewport, devtools device mode)
On a guide page with chapters.

| # | Key sequence | Expected | Observed |
|---|---|---|---|
| 1 | Tab to the Contents bar summary | Native <details> summary — focusable, Enter/Space opens without JS handlers | [ ] Pass / Fail |
| 2 | Arrow keys inside opened bar | Moves through chapter/section links | [ ] Pass / Fail |
| 3 | Escape with bar open | Bar closes; focus returns to the summary control | [ ] Pass / Fail |
| 4 | Enter on a chapter link | Jumps to chapter; bar closes after selection | [ ] Pass / Fail |

## Findings log template

| # | Location | Key sequence | Expected | Observed | Severity | Fixed in |
|---|---|---|---|---|---|---|
| 1 | [fill if any journey step fails] | | | | [High/Med/Low] | [commit/date] |

If no steps fail, record: "All journey steps passed; no findings this cycle."
Do not leave this table silently empty.

## Skip-link verification

- First tabbable element on every page: the skip-link block (JS inserts it as
  the first child of body, so it precedes header navigation). Verified in
  Journey 1 on: home, series, and content pages.
- "Skip to contents list" appears only on pages with a TOC. Verified: [ ] yes
- After activation, focus is programmatic (tabindex="-1" targets), so the next
  Tab continues from inside the target region. Verified: [ ] yes

## Focus order notes

Known, designed behaviors — record confirmation, not surprise:

- The TOC sits late in the DOM/tab order (after the content region); the
  "Skip to contents list" link exists precisely because of this — the skip
  link is the accessibility accommodation for that order. Confirmed: [ ]
- The skip-link block is body's first child, so tabbing on any page begins
  with bypass controls. Confirmed: [ ]
- The back-to-top button is appended at the end of #content — it is the last
  tab stop on a page, and it manages its own focus on hide/activate. Confirmed: [ ]
- Language menu and PDF menu both restore focus to their trigger buttons on
  Escape — pattern applied consistently. Confirmed: [ ]

## Out of scope this cycle

- The three-column guide layout — enters scope at launch
  (its hash-routing and chapter-paging keyboard behavior will get its own record)
- VoiceOver — not run this cycle; see wcag-compliance.md Known limitations
- Login/edit screens — not reachable by anonymous visitors (Lockdown); edit
  actions are staff-only and excluded from the public audit scope
