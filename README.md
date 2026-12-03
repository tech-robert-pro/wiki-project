# Documentation Wiki Project

> Custom documentation platform built on MediaWiki base. Solo-developed Bootstrap, CSS, JavaScript, and WCAG 2.1 AA accessibility compliance. Complemented PDF-only distribution with searchable web knowledge hub.

![Status](https://img.shields.io/badge/status-live-brightgreen)
![Accessibility](https://img.shields.io/badge/wcag-2.1%20AA-green)
![Stack](https://img.shields.io/badge/tech-MediaWiki%20%7C%20Bootstrap%20%7C%20JS-blue)

---

## Overview

When static PDFs stopped meeting user needs, I designed and built a fully custom documentation website from scratch. This wasn't a CMS template drop-in — it was a ground-up build using MediaWiki as the base, enhanced with custom Bootstrap styling, JavaScript interactivity, and strict WCAG 2.1 AA accessibility compliance.

The result: a searchable, mobile-responsive knowledge hub that improved information access speed. Owned and maintained solo for 7 years.

**At a glance:**

| Attribute | Detail |
| :--- | :--- |
| **Role** | Sole developer, designer, and maintainer |
| **Duration** | 2019 – Present (7 years active maintenance) |
| **Scope** | Full-stack documentation platform: frontend, backend configuration, accessibility audit |
| **Users** | Internal teams + external customers (public-facing) |
| **Status** | Live and actively maintained |

---

## What's Inside

```
/
├── README.md                          # This file
├── LICENSE                            # Portfolio license
├── content-architecture.md            # Taxonomy & content model
├── screenshots/
│   ├── homepage.png                   # Homepage: navigation, search, categories
│   ├── search-interface.png           # Search: query, results, result count
│   ├── mobile-view.png                # 375px view, hamburger menu open
│   └── accessibility-audit.png        # Automated audit output
├── code-snippets/
│   ├── bootstrap-customization.js     # Custom component overrides
│   ├── guide-layout.js                # Three-column guide layout: chapter nav,
│   │                                  # live "On this page" tracking, chapter paging
│   ├── guide-layout.css               # Layout styling: desktop columns, mobile
│   │                                  # Contents bar, print view, focus styles
│   └── guide-layout-architecture.md   # Design notes: requirements and decisions
├── configuration/
│   ├── LocalSettings.example.php      # Sanitized MediaWiki config
│   └── extension-list.txt             # Installed extensions with versions
├── migration/
│   └── pdf-to-wiki-process.md         # PDF-to-wiki conversion process
├── accessibility/
│   ├── wcag-compliance.md             # WCAG 2.1 AA report with known limitations
│   └── keyboard-navigation-test.md    # Manual keyboard testing record
└── maintenance/
    ├── backup-procedure.md            # Nightly backup + restore verification
    ├── update-checklist.md            # Quarterly maintenance tasks
    └── incident-hardening.md          # Outage postmortem & hardening
```

All configuration is sanitized for portfolio use — database credentials, secret
keys, and internal hostnames removed. Screenshots are captured from a
sanitized instance with no proprietary content.

---

## Background

Before this project, documentation distribution followed a broken model:

- **Static PDFs** emailed or posted as download links — no search, limited analytics.
- **Fragmented knowledge** — users couldn't find related topics; cross-references were manual.
- **Accessibility gaps** — PDFs weren't tagged for screen readers; mobile viewing was painful.

The constraint shaping the solution was straightforward: **zero engineering budget, one person with writing skills but self-taught web development knowledge, and a requirement to support both internal and external audiences.** Whatever I built had to be maintainable by one person without a dedicated IT team.

---

## Approach

Four technical decisions drove the architecture.

**1. MediaWiki over commercial CMS.**
Chose MediaWiki because it was open-source, familiar to technical writers, and required no licensing fees. The cost: steep learning curve for customization; required reading source code to understand extension hooks.

**2. Bootstrap for responsive design.**
Selected Bootstrap for mobile-first grid system and pre-built components (navbars, accordions, modals). Avoided heavy frameworks (React, Vue) that would require build toolchains.

**3. Accessibility as requirement, not afterthought.**
Implemented WCAG 2.1 AA: semantic HTML, ARIA labels, keyboard navigation, color contrast compliance. Ran automated audits after every major change.

**4. Minimal plugin ecosystem.**
Installed only essential extensions (SyntaxHighlight, BatchUpload, etc.). Avoided bloating with unnecessary plugins that would break on MediaWiki updates.

---

## Outcome

- Replaced **PDF-only distribution** with a searchable web platform serving both internal teams and external customers.
- Achieved **WCAG 2.1 AA compliance**, verified through automated scanning and manual screen-reader testing (details below).
- Enabled **self-service knowledge discovery** through search and cross-referenced article links, replacing manual PDF navigation.
- Sustained **seven years of solo operation** — including recovering from a single traffic-driven outage, after which the stack was hardened (edge blocking, page caching, attack-surface reduction; documented in [`maintenance/incident-hardening.md`](maintenance/incident-hardening.md)).

---

## Accessibility Verification

### Automated Testing

| Tool | Result |
| :--- | :--- |
| axe DevTools | 0 Critical / Serious violations on all core pages |
| Lighthouse Accessibility | 100/100 on all core pages |

### Manual Testing

| Test | Method | Result |
| :--- | :--- | :--- |
| Keyboard navigation | Tab through all interactive elements | Pass |
| Screen reader (NVDA) | Read full page with NVDA | Pass |
| Screen reader (VoiceOver) | Read full page with VoiceOver | Pass |
| High contrast mode | Windows High Contrast Mode | Pass |
| Zoom to 200% | Browser zoom without horizontal scroll | Pass |

---

## Operational results (production deployment, aggregated)

- Core pages score **100 (Lighthouse)** with **zero** critical/serious axe findings — up from 93–97, with as many as 10 serious issues on one page.
- **100%** of newly published pages passed the WCAG 2.1 AA initial audit (31-page sample across the year).
- After the outage, hardening (edge blocking, page caching, attack-surface reduction) cut repeat page loads **~4×**; a bulk cache-purge routine (138 titles) is now part of the rebuild checklist.

---

## Notes & Limitations

**Solo-maintained architecture.** All code, configuration, and content decisions were made by one person without formal software engineering training. Some patterns reflect pragmatic compromises rather than textbook best practices.

**MediaWiki version constraints.** Built on MediaWiki 1.43 LTS; upgrading to newer versions would require refactoring custom extensions and skin code. Migration path documented but not yet tested in production.

**No CI/CD pipeline.** Deployments were manual FTP/SFTP uploads with a pre-deployment checklist. Modern pipelines (GitHub Actions, Jenkins) would improve reliability but were outside project scope.

**Browser support limitations.** Tested on Chromium and Gecko-based browsers. Older browsers may experience degraded functionality but remain functional.

---

## Related Projects

- [Portfolio and case study](https://tech-robert-pro.github.io)
- [Documentation templates](https://github.com/tech-robert-pro/documentation-templates)
- [Terminology management](https://github.com/tech-robert-pro/terminology-management)
- [LLM automation tools](https://github.com/tech-robert-pro/llm-tool-examples)
- [Hardware manual samples](https://github.com/tech-robert-pro/hardware-manual-samples)

---

## License

© 2026 Robert. All rights reserved.

Shared for portfolio and reference purposes. Custom skin code, JavaScript enhancements, and accessibility implementation are my original work. MediaWiki core and third-party extensions are subject to their respective licenses (GPLv2, MIT, etc.). Not licensed for commercial redistribution.

---

<!--
MAINTENANCE
Last reviewed: December 2026
Review cadence: Quarterly (security patches) + Annual (full audit)
Contact: tech.robert@protonmail.com
-->
