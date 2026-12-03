# Three-Column Guide Layout — Design & Implementation Notes

## Problem

Legacy wiki pages rendered as long single-scroll articles — chapter after
chapter stacked vertically. On a hardware manual of 6-10 chapters this means
miserable scroll lengths, no persistent orientation, and no linkable address
for "chapter 5" as a destination. Print-based PDF habits imported wholesale
into the browser.

## Requirements

1. Chapter navigation, "On this page" contents with live position tracking
2. One chapter per view, with a stable, linkable URL per chapter
3. Mobile: a collapsed Contents bar instead of a third column
4. Print view that reconstructs the full linear document
5. **Zero changes to page content** — layout implemented entirely in
   JavaScript and CSS on top of the existing skin; authors write exactly as
   before

Requirement 5 was the governing constraint: content authors (me) should never
think about layout, and legacy content must work unmodified. Progressive
enhancement — if the JavaScript fails, pages degrade to the existing layout.

## Architecture

```
[Chapter nav]  [Chapter content viewport]  [On this page (live TOC)]

Mobile: nav and TOC collapse into a sliding Contents bar
Print:  full linear document restored via print stylesheet
```

- **Chapter segmentation:** JS splits the existing heading structure into
  chapter views without rewriting source.
- **Live position tracking:** scroll-spy highlights the current section in the
  "On this page" list.
- **Linkable addresses:** each chapter view gets a distinct hash/route so
  external references (support tickets, search engines) can target one
  chapter.
- **Print reconstruction:** print stylesheet undoes segmentation, restoring
  one continuous document — printed manuals still read like manuals.

## Status

Built and running in test. Launch gated on legacy content completing
modernization to the templated layout — layout and content upgrade ship
together, not separately.
