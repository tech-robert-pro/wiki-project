# Update Checklist — Quarterly Maintenance

## Quarterly pass

### 1. Versions & security
- [ ] Check MediaWiki version against releases — is the current LTS still
      supported? 
- [ ] Review security announcements; apply any missed patches
- [ ] Check PHP version against MediaWiki requirements; watch for required
      PHP upgrades with longer lead time
- [ ] Confirm the pinned LTS/MediaWiki compatibility of the custom skin
      code before any framework upgrade (ref: Notes & Limitations in the
      README — skin refactoring risk)

### 2. Extensions
- [ ] Diff installed extensions (configuration/extension-list.txt) against
      official current versions
- [ ] Update extensions individually; smoke-test after each rather than
      batch-updating (solo operation = rollback must be fast)
- [ ] Remove unused extensions discovered during the pass

### 3. Server layer
- [ ] OS package updates on the host
- [ ] nginx: config review; confirm security headers still present
      (regression check against incident-hardening.md)
- [ ] PHP-FPM: worker sizing still sane for current traffic

### 4. Backups
- [ ] Spot-check the last night's backup exists and has plausible size
- [ ] Run the quarterly restore verification (backup-procedure.md)
- [ ] Review retention: still fits storage budget

### 5. Site health
- [ ] Core-page scan: Lighthouse + axe on the fixed page set
      (recorded in the accessibility records; pass bar = 0 Critical/Serious)
- [ ] Confirm caching is active after any extension update — stale-content
      bugs surface here (ref: the bulk purge incident; a rebuild checklist
      now includes a cache purge step)
- [ ] Review 404s / broken redirects from server logs
- [ ] Spot-check that scheduled jobs are actually running (cron)

### 6. Content sanity
- [ ] Recent-changes patrol: spam or vandalism on editable namespaces
- [ ] User account audit: no unexpected new accounts

## After any MediaWiki version upgrade (additionally)

- [ ] Full backup immediately before starting
- [ ] Staging test of the upgrade path before touching production
      (documented as untested for the current version — README limitation;
      update that note when this changes)
- [ ] Verify custom skin, guide layout, and JavaScript enhancements after
- [ ] Re-run the full core-page accessibility scan

## Maintenance log template

| Quarter | Date | MediaWiki ver | Tasks done | Issues found | 
|---|---|---|---|---|
| [Qx yyyy] | [date] | [ver] | [list] | [none / describe] |
| | | | | |
