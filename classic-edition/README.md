# The Zoological Museum — College Department of Zoology

A Victorian / Edwardian London natural-history museum website, built in dark walnut,
aged brass and parchment, with hand-drawn engraved plates. It contains the full
specimen catalogue transcribed from the departmental PDF inventories.

## Open the website

Double-click `index.html` in this folder, or open it in any modern browser. No build
step, server, or internet connection is required — all fonts, illustrations and data
are stored locally.

## What is included

- **The Gallery** — an illustrated walnut display case, catalogue statistics and four
  featured cabinets.
- **Specimen Catalogue** — 392 names across 22 taxonomic divisions, with live search,
  division index, A–Z index, plaque/ledger views and a specimen detail case showing
  accession numbers, engraved plate, shelf register and label notes.
- **Shelf Inventories** — exact shelf-by-shelf jar transcription (157 jars across five
  shelves), preserving original spellings, duplicates and uncertain readings.
- **Anatomical Preparations** — 20 dissection and life-history jars (frog systems, rat
  digestive system, dissected viper, cocoons, development series).
- **Notes & Provenance** — catalogue conventions, sources and a place for your college
  name and visiting details.
- **Print Catalogue** — a print stylesheet for producing a clean paper catalogue.

## Sources transcribed

1. `Zoology_Catalogue_Species_List (1).pdf` — consolidated 22-division name list.
2. `Zoology Museum Specimen Catalogue.pdf` — shelf-by-shelf jar inventory and combined
   cabinet list including anatomical/life-history jars.

Scientific names, genus/family labels, common names and handwritten jar-label variants
are kept as recorded; this is a faithful inventory of the museum's labels, not a
revised taxonomic checklist.

## How to edit or add specimens

Open `assets/data.js`:

- `groups` holds the 22 taxonomic divisions. Each group has `numeral`, `title`,
  `heading`, `plate` (engraving name) and `items`.
- `items` are plain strings, e.g. `"Naja naja"`. To add a note to a label, use the
  object form: `{ name: "Some name", note: "Label note shown in the detail case." }`.
- `shelves` holds the numbered jar lists in exact shelf order.
- `preparations` holds anatomical and life-history jars.

Accession numbers (`ZM-0001` onward) and shelf cross-references are generated
automatically when the page loads, so you do not need to maintain them by hand.

To personalise the museum name, college name, curator and visiting hours, edit the
masthead and the **Visiting the Cabinet** card in `index.html`.

## File layout

```
index.html          Page structure and text
assets/styles.css   Walnut, brass & parchment design system
assets/fonts.css    Self-hosted serif typefaces
assets/fonts/       WOFF2 font files
assets/data.js      Specimen catalogue, shelf registers, preparations
assets/plates.js    SVG engraved plate illustrations
assets/app.js       Search, filters, views, detail case, shelf tabs
```
