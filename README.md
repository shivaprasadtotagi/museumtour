# The Zoological Museum — A Journey Through the Wonders of Life

An immersive Victorian England (1850–1900) zoology museum web application built with
React, Vite, Tailwind CSS, GSAP, Framer Motion and Three.js. Mahogany and dark oak
cabinets, engraved brass, aged parchment, candlelight, floating dust and original
hand-drawn engravings frame a faithful transcription of the departmental specimen
inventories of the **Department of Zoology, K.L.E. Society's Raja Lakhamagouda
Science Institute (Autonomous), Belagavi, Karnataka, India** ( institute est. 1935;
Zoology department est. 1958 — https://rlsinstitute.edu.in/zoology/ ).

## Run the website

```bash
npm install
npm run dev
```

Open `http://localhost:5173/`. To produce a static production build in `dist/`:

```bash
npm run build
npm run preview        # http://localhost:4173/
```

All fonts, illustrations, sounds and data are bundled locally — no internet access
or external font CDN is needed. A finished, dependency-free static edition of the
site is preserved in `classic-edition/` (open `classic-edition/index.html`
directly in a browser).

## What is included

- **Cinematic Entrance** — brass compass loader, enormous antique wooden doors with
  an engraved nameplate and glowing "Enter the Museum" control, door-opening
  animation and procedural Web Audio soundscape (toggleable).
- **Engraved Signboard Navigation** — Museum Entrance, Explore Galleries, Specimen
  Collection, Evolution, Virtual Laboratory, Darwin's Study, Student Resources and
  About the Museum, plus Professor Mode, Still Mode (reduced motion) and mute.
- **Exhibition Halls** — Hall of Invertebrates and Hall of Vertebrates with pull-out
  wooden drawers, illuminated glass cabinets, an animated medusa and a comparative
  skeleton strip; the Fossil Chamber with a geological time scale and an interactive
  excavation tray (labelled demonstration).
- **Specimen Collection** — 392 names across 22 taxonomic divisions, with live
  search, hall and division filters, A–Z index, plaque/ledger views, and
  registers (157 numbered jars) and 20 anatomical/life-history preparations.
- **Specimen Information Panel** — common name, italic scientific name, taxonomy,
  habitat and distribution, morphology, adaptations, evolutionary significance,
  conservation, notes, references, verified specimen photograph with magnifying lens
  and engraving toggle, and previous/next/print controls. Curated scientific profiles
  are provided for representative specimens; departmental jar labels without a species
  determination receive explicitly labelled division-level context rather than
  invented IDs.
- **Specimen Photographs** — 386 freely licensed photographs from Wikimedia Commons /
  Wikipedia, matched against GBIF (Animalia only) and saved locally under
  `public/specimen-photos/` with artist and licence credits on every record. Exact
  species photographs, genus-level representatives and common-name/obsolete-name
  reference images are captioned distinctly; these depict living or illustrated taxa,
  not the physical departmental jars. Regenerate with
  `python scripts/fetch_specimen_photos.py` and `python scripts/fill_photo_gaps.py`.
- **Curatorial Study Plates** — six original generated Victorian study plates in
  `public/study-plates/` for the illegible or unconfirmed cabinet labels
  (`Rhynocbdella`, `Chorinamous`, `Lactrius`, `Sciaenaglauca`, `Sisy / Lais (unclear)`,
  `Isoel (unclear)`), captioned explicitly as artistic interpretations rather than
  verified photographs or species determinations. Regenerate with
  `node scripts/generate_study_plates.mjs`.
- **Museum Hall Artwork** — five verified, freely licensed museum-hall and cabinet
  photographs in `public/hall-art/` (Oxford's Gothic museum court, Hintze Hall with
  the suspended blue whale skeleton, preserved-specimen jars, Darwin's study at
  Down House, and a fossil cabinet), each credited with artist and licence.
  Atmospheric context imagery only, not photographs of this college department.
  Regenerate with `python scripts/download_hall_art.py`.
- **Gallery of Evolution** — Lamarck, Darwin, Wallace, de Vries and the Modern
  Synthesis; a quantitative beak-depth natural-selection simulation; an interactive
  branching cladogram; homologous limbs and vestigial organs.
- **Comparative Anatomy Laboratory** — fish, frog and rat comparison across
  skeletal, circulatory, digestive and nervous systems; a rotatable Three.js
  colour-coded teaching schematic (explicitly labelled as a demonstration, not a
  specimen scan); virtual practicals with an observation checklist.
- **Darwin's Study** — leather-bound field journals with page-turn animations and
  handwritten notes, H.M.S. Beagle voyage chart and adaptive-radiation finches.
- **Student Resources** — eight-question zoological quiz, specimen identification
  challenge, searchable glossary, downloadable revision notes, nine-stop guided
  tour and full-screen-friendly Professor Mode with enlarged plates and type.
- **Victorian Typography** — bold Cinzel display headings, Cormorant Garamond
  semibold specimen names and heavy IM Fell English SC small-caps labels, all
  self-hosted as WOFF2 files (no external font CDN).
- **Accessibility** — reduced-motion ("Still Mode") toggle, static alternatives,
  keyboard controls (`Escape`, `←`, `→` in the specimen panel), self-hosted fonts,
  print stylesheet and responsive layouts.

## Sources transcribed

1. `Zoology_Catalogue_Species_List (1).pdf` — consolidated 22-division name list
   (392 names including cross-referenced cabinet labels).
2. `Zoology Museum Specimen Catalogue.pdf` — jar inventory (157 jars
  , combined cabinet list and 20 anatomical / life-history
   preparations.

Original spellings, genus-only labels, duplicate jars and uncertain readings are
preserved faithfully in `src/data/catalogue.js`; accession numbers (`ZM-0001`
onward) are generated automatically.

Evolutionary simulations, the excavation tray, the 3D schematic and scientific
profiles are labelled educational interpretations based on standard zoological
literature, not physical departmental records.

## Project layout

```
index.html                    Vite entry point
src/main.jsx                  React root
src/App.jsx                   Entrance flow, sections, specimen panel, Professor Mode
src/styles/index.css          Victorian design system and animations
src/styles/fonts.css          Self-hosted @font-face declarations
src/styles/fonts/             WOFF2 files (Cinzel, Cormorant, EB Garamond, IM Fell SC)
src/data/catalogue.js         Exact PDF transcription and accessions
src/data/profiles.js          Curated scientific profiles and aliases
src/data/exhibits.js          Timeline, journals, quizzes, glossary, practicals, tour
src/data/plates.js            13 original SVG engraved plates
src/lib/specimenInfo.js       Profile resolution and division-level context
src/lib/audio.js              Procedural Web Audio soundscape
src/lib/useReducedMotion.js   Reduced-motion preference hook
src/components/               Rooms, navigation, panels, 3D schematic, ambience
src/data/specimenPhotos.js    Photo records with artist, licence and source credits
src/data/hallArt.js           Hall artwork records with credits
src/data/studyPlates.js       Original study plates for unconfirmed labels
src/data/birdSounds.js        Freely licensed bird calls mapped to Aves labels
src/data/mammalSounds.js      Freely licensed mammal calls mapped to Mammalia labels
src/data/college.js           Verified institutional and department information
public/specimen-photos/       Locally stored, freely licensed specimen photographs
public/hall-art/              Verified, credited museum-hall context photographs
public/study-plates/          Generated curatorial study plates (SVG)
public/bird-sounds/           Locally stored, credited bird call recordings (WAV)
public/mammal-sounds/         Locally stored, credited mammal call recordings (OGG/OGA)
public/collection-index/      Project-supplied R.L.S. Institute museum visualization
scripts/                      Photo sourcing, hall art & plate generation scripts
classic-edition/              Preserved standalone HTML/CSS/JS edition
```

## Editing the collection

- Add or correct labels in `src/data/catalogue.js` (`groups` and accessioned `specimens`, plus `preparations`).
  `items` are plain strings, or `{ name, note }` objects for label annotations.
- Add scientific profiles in `src/data/profiles.js` and map aliases there.
- Update rooms, journals, quizzes, glossary or study notes in `src/data/exhibits.js`.
- Rebuild with `npm run build` to verify the production bundle.
