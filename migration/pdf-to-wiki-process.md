# PDF-to-Wiki Migration Process

## Context

For nine years, hardware documentation shipped exclusively as PDF: authored in
Adobe InDesign, exported, published to a downloads section. The wiki project
converted that archive into a searchable web knowledge base. This document
records how the migration was performed, what broke, and what I would do
differently — so the next person converting print documentation doesn't
rediscover it the hard way.

Scale: hundreds of manuals across multiple product lines (monitors, projectors,
large-format displays), converted incrementally while the PDF publication
process continued in parallel.

## Pipeline overview

The process was **hybrid**: scripted first-pass extraction followed by manual
restructuring. Neither pure-automation nor pure-manual was viable.

```
InDesign source ──► PDF (published) ──► scripted extraction ──► raw draft page
      │                                                        │
      └──► re-export figures from source files ──► web-ready images
                                                               │
                                                    manual restructuring
                                                               │
                                                    review + publication
```

### Stage 1 — Scripted first pass
Bulk extraction of text and tables from the published PDFs produced raw draft
pages. This handled the predictable 70%: body paragraphs, headings,
captions. It never handled tables well (see Bottleneck below). Extraction
scripts were treated as disposable tooling — the value was in the workflow, not
the code, so the wiki became the system of record, not the scripts.

### Stage 2 — Figure re-export from source files
Figures were **not** pulled from PDFs. PDF-embedded images arrive compressed,
cropped, and stripped of layer information. Instead, every figure was
re-exported from the original InDesign/Illustrator sources:
- Line-art and callout diagrams exported as SVG (crisp at any zoom, no raster blur on retina screens)
- Photographic imagery exported as PNG at web resolution
- Print-specific artifacts removed: crop marks, bleed, "see page N" cross-references rewritten as wiki links

### Stage 3 — Manual restructuring
Each extracted draft was manually restructured into a wiki page:
- Print navigation ("Chapter 3") replaced by wiki categories and backlinks
- Numbered section hierarchies flattened into heading levels with anchors
- Safety notices reformatted from print box conventions into consistent wiki callouts
- Page-number cross-references converted to internal links

### Stage 4 — Review and publication
Same technical accuracy review as a new manual: every specification table
checked against the PDF original, every procedure walked step-by-step.

## URL continuity

Old PDF download links were preserved via **server-side redirects** to the
corresponding wiki pages. Rationale: external sites, bookmarks, support
tickets, and search indexes had accumulated years of deep links to PDFs.
Breaking them would trade a discoverability gain for a support-ticket
regression. Redirects were maintained as a mapping table (PDF URL → wiki page),
which doubled as the migration tracking document.

## The bottleneck: PDF text quality

The single biggest source of rework was **text extraction quality from PDFs**.
Print-era PDFs are optimized for visual fidelity, not data recovery:

1. **Tables** — multi-column spec tables extracted as interleaved line soup.
   Row and column relationships survived only if the source used tagged
   structure; ours mostly didn't. Spec tables were ultimately rebuilt by hand
   against the source.
2. **Reading order** — two-column layouts and boxed sidebars extracted out of
   order, silently. Detection required human review of every page.
3. **Hyphenation and ligatures** — print hyphenation ("connec-
   tion") leaked into extracted text as broken words.
4. **Character encoding** — special symbols (Ω, °, ″) occasionally extracted
   as garbage glyphs, which is dangerous in hardware specs where ° vs ″
   matters.

**Mitigation that worked:** treat extraction output as a *suggestion*, never a
deliverable. Word-level diffs against the original caught encoding corruption;
spec tables skipped extraction entirely and were rebuilt from source.

**What I'd do differently:** migrate from the InDesign source files with a
structured-output export (tagged PDF or XML round-trip), not from the published
PDF. Published PDFs are a lossy projection of the real content. Building the
pipeline on the print artifact guaranteed the text-quality ceiling.

## Checklist (per manual)

- [ ] Extract text pass; flag pages with tables/sidebars for manual rebuild
- [ ] Re-export all figures from source files (SVG for line art, PNG for photo)
- [ ] Rewrite page cross-references as wiki links
- [ ] Rebuild spec tables by hand against source
- [ ] Diff extracted text against original (encoding artifacts)
- [ ] Accuracy review of procedures and specifications
- [ ] Add redirect entry (old PDF URL → wiki page)
- [ ] Retire print-only artifacts (crop refs, page numbers, TOC)
