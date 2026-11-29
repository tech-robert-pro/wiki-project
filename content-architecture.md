# Content Architecture — Knowledge Hub Taxonomy

## Design principles

1. **Users arrive by product, not document type.** Every entry point is a
   product category first. Nobody thinks "I want a quick start guide" — they
   think "I have this monitor."
2. **Series before model.** Content shared across a product series lives at
   series level; only genuinely model-specific content (spec sheets) descends
   to model pages. This keeps the wiki maintainable — one writer cannot
   maintain per-model pages for everything.
3. **Software is a first-class citizen.** Firmware and utility documentation
   doesn't map cleanly to one hardware model, so software docs sit as a peer
   of hardware series rather than being scattered across them.
4. **Video lives in the wiki.** FAQ/support videos are hosted within the same
   taxonomy rather than a separate video portal, so search stays unified.

## Taxonomy

```
Category → Series → Model → Document type → Language
```

| Level | Example | Notes |
|---|---|---|
| Category | Monitors | Six top-level hardware categories in total |
| Series | Mid-range consumer series | Series page lists all covered models |
| Model | Individual product | Spec sheet level; inherits series-level docs |
| Document type | Quick start, user guide, FAQ | See below |
| Language | Per-market translations | Glossary-controlled terminology |

## Document types per series

| Type | Owner workflow | Update trigger |
|---|---|---|
| Quick start | New product | One-time + regulatory changes |
| Full user guide | New product + revision cycle | Firmware/UI changes |
| Specifications | Spec sheet data | Component or certification changes |
| FAQ | Support ticket mining | Quarterly review |
| Video | Support team request | New common failure modes |

## Decisions worth stealing

- **Inheritance at series level.** Model pages link up to series content
  instead of duplicating it. Update a procedure once, all models benefit.
- **Explicit document-type contract.** Each series page serves a fixed set of
  document types (above). If a type isn't listed, it doesn't exist for that
  series — prevents orphan pages.
- **Software as peer category.** Utilities and firmware docs would otherwise
  be duplicated N times across N models.
- **Redirect discipline.** Every retired URL gets a server redirect to its
  successor. Search indexes forgive a redesign; they don't forgive 404s.
