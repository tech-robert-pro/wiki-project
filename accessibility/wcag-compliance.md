# WCAG 2.1 AA Compliance Report

## Conformance claim

- **Standard tested against:** WCAG 2.1, Level AA
- **Conformance status:** Partially conformant
- **Dates of assessment:** Q4 2026 core scan run 2026-10-29; new-content and
  rebuild sample through 2026-12-01
- **Method:** Automated scanning (axe DevTools, Lighthouse, WAVE as a fixing
  aid) + structured manual testing (below)

## Scope

- **Core scan:** the fixed set of six core template pages scanned every
  quarter (home, monitor series index, monitor user guide, projector user
  guide, interactive-display user guide, search results). The same six
  pages each quarter, so the trend is comparable.
- **New content:** 31 pages sampled across the year — new user-guide pages
  published in Q2 and Q4, plus a random 12-page sample of the 108 pages
  rebuilt in November (random.sample, seed 20261201).
- **Pass bar:** zero axe Critical/Serious findings + manual review.

## Summary of results

| Criterion | Level | Status | Notes |
|---|---|---|---|
| 1.1.1 Non-text Content | A | Pass | Alt-text policy on figures; icon-only controls carry aria-labels; decorative SVG marked aria-hidden |
| 1.3.1 Info and Relationships | A | Pass | Heading hierarchy, native table markup, sr-only captions retained for AT, TOC as native button + aria-expanded/controls |
| 1.4.1 Use of Color | A | Pass | Running-text links underlined (link color vs body text ≈1.6:1 without underline); search pagination links underlined |
| 1.4.3 Contrast (Minimum) | AA | Pass | Focus indicator 3px #0066cc = 5.6:1 on white; visited links #767676 raised from 3.55:1 (#888) to ≥4.5:1 in 2026; body text #222 on white |
| 1.4.4 Resize Text | AA | Pass | Tested at 200% browser zoom, no horizontal scrolling |
| 1.4.10 Reflow | AA | Pass | At 320px width: sticky Contents bar layout, stacked 3-column tables, no horizontal scroll |
| 1.4.11 Non-text Contrast | AA | Pass | Icons, form borders |
| 2.1.1 / 2.1.2 Keyboard | A | Pass | See keyboard-navigation-test.md; all controls native-focusable or keyboard-handled (arrow keys, Home/End, Escape) |
| 2.4.1 Bypass Blocks | A | Pass | Skip links as first tab stop; targets tabindex="-1" so focus moves, not just scroll |
| 2.4.3 Focus Order | AA | Pass | Back-to-top hands focus to page heading when hidden while focused and after scroll-to-top; menus return focus to their trigger on Escape |
| 2.4.4 Link Purpose | A | Pass | Link text conventions |
| 2.4.7 Focus Visible | AA | Pass | Single site-wide :focus-visible ring, !important to survive Bootstrap's outline reset |
| 3.1.1 / 3.1.2 Language | A / AA | Pass | lang attribute per page content language; translated display titles permitted |
| 4.1.2 Name, Role, Value | A | Pass | Language picker aria-label (with late-skin-rebuild MutationObserver guard); social icons labeled post-injection; PDF/menu controls announce state |

Beyond the 2.1 pass bar, several WCAG 2.2 target-size improvements were
implemented proactively (24×24px TOC toggles, 44px citation arrows and
footer toggles, SC 2.5.8). They are recorded as forward work, not claimed
as 2.1 conformance.

## Manual testing protocol

| Test | Method | Result |
|---|---|---|
| Keyboard navigation | Tab through all interactive elements, guided journeys (see keyboard-navigation-test.md) | Pass |
| Screen reader (NVDA) | Read full page with NVDA 2026.03.02 | Pass |
| High contrast mode | Windows High Contrast Mode | Pass |
| Zoom to 200% | Browser zoom without horizontal scroll | Pass |

Screen-reader coverage note: testing used NVDA on Windows. VoiceOver (macOS)
was not part of this assessment cycle — see Known limitations.

## Known limitations

- **Single screen reader.** NVDA-only coverage; VoiceOver has not been run
  in this cycle. WebAIM survey data shows NVDA and VoiceOver users encounter
  different defects, so VO testing is planned before claiming broader
  conformance.
- **Multimedia Viewer metadata suppression is a workaround.** Metadata panels
  are CSS-hidden rather than the viewer being configured correctly; the
  viewer should be configured at source.
- **The language picker regressed once before.** Its accessible name was lost
  between the Q2 and Q4 scans and fixed in October; a MutationObserver now
  re-applies it, but the root cause (late skin rebuilds) means it must be
  watched in every quarterly scan.
- **One quarter without data.** No scan ran in Q3 2026; the gap cannot be
  reconstructed retroactively. Trend lines read Q2 → Q4.
- **Three-column guide layout not in scope.** It runs in test mode behind a
  URL parameter; it will enter the audit scope when it launches.
- **Sample-based claims.** The November rebuild was verified by a 12-page
  random sample, not all 108 pages; WAVE is used as a fixing aid during
  remediation and is not part of the logged pass bar.

## Fixes applied during this assessment

Applied site-wide during the Q4 2026 scan (2026-10-29), each fixing a whole
class of pages rather than single instances:

1. **Footer touch targets enlarged site-wide** (WCAG 2.2 SC 2.5.8) —
   Lighthouse touch-target findings cleared.
2. **TOC accordion rebuilt** — toggle moved out of the link as a native
   `<button>` with per-section labels; removes nested-interactive and
   touch-target overlap findings.
3. **Header language picker given an accessible name**, with translated
   labels (link-name regression fixed).
4. **Search results page** — Q2 link-in-text-block finding (results-per-page
   links) no longer flagged; zero Critical/Serious, from 10 Serious in Q2.
5. **Cache-purge routine added to the rebuild checklist** (2026-12-01) after
   rebuilt pages were initially served stale; verification now includes a
   logged-out visitor check.

Result: all six core pages at Lighthouse 100 with zero axe Critical/Serious
findings, up from 93–97 and as many as 10 Serious on one page in Q2.

## Tooling

- **axe DevTools 4.141.0** (extension) — engine axe-core 4.13.0, ruleset
  WCAG 2.1 AA, Best Practices off; pass bar = 0 Critical/Serious
- **Lighthouse 100.0.0.5** (Chrome extension) — Accessibility category; core
  pages scored 100
- **NVDA 2026.03.02** — manual screen-reader passes
- **WAVE 3.3.4.0** — fixing aid during remediation; not part of the logged
  conformance evidence

Method note: automated tools cover a minority of WCAG criteria; the manual
protocol above (keyboard, screen reader, high contrast, zoom) is what
supports the criteria the scanners cannot reach.
