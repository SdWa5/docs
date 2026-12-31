# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

## [Unreleased]

### Added

- `TODO.md`: item 17.17, the handbook and the other pages kept up to date in both directions
- `TODO.md`: item 17.16, a page about RMS, nominal, program and peak power with visualizations

## [0.58.2] - 2026-12-31

### Changed

- The speaker page index tracks driver sensitivity and the thirteen enclosure types.
- The documentation priorities cover loudspeaker systems, German build plans and professional measurement practice.
- `docs/speaker-plans.md`: Plans systèmes stands in the table and links to its list of plans.

## [0.58.1] - 2026-12-30

### Added

- `TODO.md`: item 11.1, figures for the sound handbook and its gaps to the measurements of the projects, first
- `TODO.md`: items 17.14 and 17.15, what the pages of the speakers lack, and their German text
- `docs/speaker-pages.html`: a table of what every page of the build plans has and what it lacks, and the planned pages
  and speakers
- `TODO.md`: Othorn, Gjallerhorn and Skhorn as candidates in item 17.13
- `TODO.md`: the number of folds in the speaker designer, in item 17.9
- `TODO.md`: the compression of the horns on the pages of the speakers, in item 17.12
- `npm run check` in `scripts/site/`: compares the marks of the table with the pages, on every push

### Changed

- `scripts/site/site.css`: the menu beside a text has a darker ground in dark mode
- `TODO.md`: the compression of the Flexy in item 17.12, with its driver and the frame of the lid

## [0.58.0] - 2026-12-30

### Added

- `docs/speaker-plans.md`: ten sites with speaker plans by others
- `docs/speaker-plans.md` in the catalog, below the build plans
- `TODO.md`: extreme examples for the horn foldings, and cabinets by others among our build plans and in Speaker
  Simulator 5

## [0.57.0] - 2026-12-30

### Added

- `scripts/site/catalog.mjs`: a card for Speaker Simulator 5, the 3D builder at `3d.sdwa5.org`, first below Software

### Changed

- `scripts/site/`: the place at the top of a speaker's page holds every picture of the page. Each small one keeps its
  place, and the large one has its name below it
- `docs/sound-reinforcement/14-loudspeakers.md`: the page on enclosure types names volume and tuning, too
- `TODO.md`: item 17.12 proposes them for the page of every speaker, and item 17.10 says that the step sequencer is
  online

## [0.56.0] - 2026-12-29

### Added

- TODO: drawing and list on the page about XDJ-RR modding that highlight each other
- TODO: a section about the step sequencer and synthesizer of the website
- TODO: what horn foldings and closed ports do to a box, with cuts and graphs, and where the docs show it
- TODO: the level of the SKRAM for each number of open vents

### Changed

- TODO: the banana for scale stands in one picture of a speaker's page only
- TODO: the section about the website's sequencer links to its description in `sdwa5-vps`
- Build plans: each speaker's page shows it cut open, and only its last picture has the banana for scale
- `scripts/site/`: the pictures that open a page share one place, and a click on a small one shows it large
- `scripts/site/`: a page names the size of its pictures, so a link to a heading ends at that heading
- `README.md`: names the script behind the graphs on measuring a cabinet

### Removed

- TODO: items 17.1 to 17.3, cuts, banana and cut plan on the pages of the speakers

## [0.55.0] - 2026-12-28

### Added

- TODO: tops, point sources and line arrays, and isobaric and cardioid boxes beside the enclosure types

### Changed

- Build plans: the page on enclosure types from sdwa5-3d has twelve types now, each with its frequency range, and the
  catalogue and chapter 14 of the handbook say so
- `scripts/site/site.css`: the picture below the title is limited in its width, so a tall one is not small
- `docs/google-workspace.md`: links the backup page of `sdwa5-vps` instead of repeating it
- `scripts/site/tests/site.test.mjs`: a speaker's page may show further pictures below the one that opens it

## [0.54.0] - 2026-12-27

### Added

- Build plans: a page on the types of speaker enclosures and one on measuring the sound of a cabinet
- Handbook, chapter 16: the impedance curve of a cabinet and how it is measured
- `scripts/measuring/draw.py`, which draws the pictures on measuring a cabinet
- TODO: the speakers cut open on their own pages, the banana for scale, build plan and cut plan in one section

### Changed

- Build plans: "Measuring a cabinet" is now "Measuring the size and weight of a cabinet"
- Handbook, chapter 14: links the enclosure types that the new page shows cut open, and the impedance curve
- `scripts/site/site.css`: two pictures for dark and light pages in one paragraph stand side by side where there is room
- `scripts/site/render.mjs`: the PDF shows the pictures of the handbook, on their light ground

### Removed

- TODO: the overview of enclosure types, their side cuts and the acoustic measuring of a cabinet, which are online

## [0.53.0] - 2026-12-26

### Added

- `scripts/site/build-site.mjs`: a page that opens with an SVG also gets it as WebP for the preview of a link, because
  chat apps show no SVG there. The first such page is "XDJ-RR modding"

## [0.52.0] - 2026-12-26

### Changed

- Index and Software: the DSP editor, the USB stick and playlist tool and "XDJ-RR modding" come first, and the DJ gear
  service app comes after the Dolibarr modules
- `scripts/site/catalog.mjs`: a link to another site is an entry of `pages` without a `file`, so it can stand anywhere
  among them
- `docs/services.md`: the software part names the mods for the XDJ-RR

## [0.51.0] - 2026-12-26

### Added

- Build plans: a page for the SKRAM
- `scripts/site/site.mjs`: an SVG of a text comes along as it is, and one without a twin on a light ground is a drawing
  that dark mode turns around
- TODO: links from the German pages to the German pages of the shop

### Changed

- `scripts/site/site.css`: the first column of a table without a header names its rows, and two drawings in one paragraph
  stand side by side where there is room

### Removed

- TODO: cut plans, credits, the SKRAM's page and links to the list of what SdWa5 has, which the speakers' pages have now

## [0.50.0] - 2026-12-26

### Added

- Index and Software: "XDJ-RR modding" has a card of its own
- `scripts/site/catalog.mjs`: `card` gives a page below another a card of its own
- TODO: links from the speakers' pages to the list of what SdWa5 has

### Changed

- Search: the German sentence on the software names the mods, too

### Removed

- TODO: the docs on the homepage of sdwa5.org, where they are the first tile now

## [0.49.0] - 2026-12-26

### Added

- `scripts/site/site.mjs`: a graph that a page takes from sdwa5-dsp shows its twin on a light ground in light mode

### Removed

- `TODO.md`: the item on plots on the speaker pages, which show them now

## [0.48.0] - 2026-12-26

### Added

- `scripts/site/catalog.mjs`: the page Our scientific method among the main pages of the sound system, also for the
  German search
- `TODO.md`: the docs among the first items on the homepage of sdwa5.org

### Changed

- `docs/services.md`: shorter section on Vaultwarden

## [0.47.2] - 2026-12-26

### Changed

- `scripts/site/site.css`: the ground of code comes from the theme of sdwa5.org

### Removed

- `TODO.md`: the item on a darker theme with brighter lines, live since 2026-12-26

## [0.47.1] - 2026-12-26

### Changed

- `scripts/site/site.css`: code has a ground of its own, so the lines can get brighter, and a page without the shop
  around it has the darker colours that sdwa5.org gets

### Fixed

- `scripts/site/build-site.mjs`, `scripts/site/site.css`: the diagrams of the handbook follow light and dark mode, too.
  In light mode their arrows were hardly visible

## [0.47.0] - 2026-12-26

### Added

- `scripts/site/site.mjs`, `scripts/site/site.css`: a speaker picture with a twin on a light ground, `<name>-light`,
  shows that one in light mode
- `scripts/site/catalog.mjs`: `drawings` marks a page whose graphs dark mode turns around, so their ground is that of
  the page

### Changed

- [Acoustics](docs/acoustics.md), `scripts/acoustics/plots.py`: the graphs are readable on a phone. A number at the end
  of each curve leads to its name and its average below the plot
- `docs/services.md`: info@sdwa5.org is the contact mail of the Facebook, Instagram and YouTube profiles

### Removed

- `TODO.md`: the items on pictures and graphs in light mode and on the sections of the menu

## [0.46.0] - 2026-12-26

### Added

- `TODO.md`: item 17 lists the owner's wishes for the docs site and its build plan pages
- `TODO.md`: item 17.7 asks for darker grounds and brighter lines in the dark theme
- `TODO.md`: item 11 asks for questions per chapter and an ear training
- `TODO.md`: item 17.3 notes that the plots on the speaker pages were requested again
- `TODO.md`: items 17.8 to 17.12 ask for an overview of the enclosure types with side cuts and later simulations, for
  the acoustic measuring of a cabinet and for a page of the SKRAM

### Changed

- `scripts/site/catalog.mjs`, `scripts/site/site.mjs`: the index begins with "Our sound system", as links beside
  Learn
- `docs/services.md`: the parts of the docs site in the order of the index
- [Organization](docs/organization.md): the Bezirkshauptmannschaft Braunau confirmed the new Zustellanschrift on
  2026-10-22, and the ZVR extract of 2026-12-24 shows it. That extract is now the source of the register data.
- [Organization](docs/organization.md): the second Rechnungsprüfer is given by role, because the ZVR register lists
  no auditors.
- [Organization](docs/organization.md), `TODO.md`: the Sitz in the shop's Impressum changes with the move of the Sitz
- [Going public](docs/going-public.md): the Obmann's name stays because every commit carries it
- [Statuten, draft amendment](docs/statuten-entwurf.md): § 2 names the purpose apart from the means, § 3
  lists all activities and sources of money, and § 15 Abs. 3 fixes the use of the assets, as §§ 40 and 41 BAO
  ask for
- [Statuten, draft amendment](docs/statuten-entwurf.md): § 3 also names the exchange with interested people and the
  income from workshops, and the basis says why § 15 pays members nothing back
- `TODO.md`: item 6 reports the changed clauses to the Finanzamt
- `README.md`, [Google Workspace](docs/google-workspace.md): info@sdwa5.org is the main contact, and
  shop@sdwa5.org is only for the shop
- [Google Workspace](docs/google-workspace.md): four users, all in the group

### Removed

- `TODO.md`: the item on the gap between "Our sound system" and the other docs

### Fixed

- `scripts/site/site.css`: the side menu has no ground of its own from 992 to 1199 pixels, where it ended before the
  edge of the page

## [0.45.2] - 2026-12-25

### Changed

- `scripts/site/catalog.mjs`: the German search also finds the docs by "Doku", the build plans by "Bauanleitung", the
  handbook by "Beschallung" and the settings by "Trennfrequenz"

## [0.45.1] - 2026-12-25

### Fixed

- `scripts/site/catalog.mjs`: a search for "2x12" finds the self-built top, whose title had the multiplication sign

## [0.45.0] - 2026-12-25

### Added

- `scripts/site/build-site.mjs`: the search also finds the pages and products of sdwa5.org, in both languages, and the
  title and the description of a page weigh most
- `scripts/site/catalog.mjs`: German sentences, by which the German search finds the main pages of the docs
- `scripts/site/catalog.mjs`: links to the USB stick and playlist tool and to agent-eta below Software

### Changed

- The site is part of [sdwa5.org](https://sdwa5.org/docs/), and docs.sdwa5.org redirects there
- `scripts/site/site.mjs`: a page has no header and footer of its own, a path above the title names its place, and every
  address in it is relative, also where a text names a page of the site in full
- `scripts/site/site.css`: every rule stands below `.sdwa5-docs`
- `site.yml`: the branch `web` names the pages of `SdWa5/dsp` as `dsp`
- `README.md`, `docs/services.md`, `docs/sound-reinforcement.md`: the new address

### Removed

- `scripts/site/`: the logo, the icon, the fonts, the page for unknown addresses and `robots.txt`, which sdwa5.org has

## [0.44.0] - 2026-12-24

### Added

- [docs.sdwa5.org](https://docs.sdwa5.org/build-plans/self-built-top-2x12/) shows the self-built top of `SdWa5/3d`
  among the build plans.

## [0.43.1] - 2026-12-24

### Added

- `TODO.md`: item 16 proposes the PDFs that [docs/merch.md](docs/merch.md) names for download

### Changed

- `site.yml`: a daily run that finds nothing new leaves the branch `web` as it is
- `scripts/site/render.mjs`: `textOf` reads the text of a piece of HTML, for heading ids and descriptions

## [0.43.0] - 2026-12-24

### Added

- [docs.sdwa5.org](https://docs.sdwa5.org/) shows [Acoustics](docs/acoustics.md), the [statutes](docs/statuten.md), the
  build plans of `SdWa5/3d` and the manuals of `SdWa5/dsp`, `xdj-rr`, `banksync` and `dolibarr-pmtools` next to the
  handbook. `scripts/site/catalog.mjs` names the text behind each page.
- One index, menu and search over the whole site, the sound system pages of `SdWa5/dsp` included
- The index lists the texts that are only on GitHub.
- Titles, descriptions and link previews of all pages, `sitemap.xml`, `robots.txt` and a page for unknown addresses
- `site.yml` also runs once a day, for changes in the sibling repositories.
- `.github/scripts/clone-siblings.sh` with tests

### Changed

- `scripts/sound-reinforcement/` is now `scripts/site/`.
- `site.yml` writes the site to the branch `web` instead of `site`.
- Links from the web pages of the handbook to the sibling repositories lead to the page of docs.sdwa5.org that shows
  the text.
- `docs/statuten.md` holds the German text only. The notes on its source, numbering and defects moved to
  [statuten-entwurf.md](docs/statuten-entwurf.md).

## [0.42.0] - 2026-12-23

### Changed

- `scripts/sound-reinforcement/build.mjs` needs the path of the PDF as its argument.
- [Sound reinforcement](docs/sound-reinforcement.md) says where its links to the sibling repositories lead.

### Removed

- The PDF of the handbook under `docs/assets/sound-reinforcement/`. The current one is at
  [docs.sdwa5.org](https://docs.sdwa5.org/sound-reinforcement/sdwa5-sound-reinforcement.pdf).

## [0.41.1] - 2026-12-23

### Fixed

- The sound reinforcement PDF starts with its title instead of a page that holds one line, and that line names the
  site as the current version.

## [0.41.0] - 2026-12-23

### Added

- [Sound reinforcement](docs/sound-reinforcement.md) as web pages and one PDF at
  [docs.sdwa5.org](https://docs.sdwa5.org/sound-reinforcement/). `site.yml` builds both when a chapter changes and
  writes them to the branch `site`.
- `docs/services.md`: docs site
- `SdWa5/xdj-rr` is public, listed in the README and in [GitHub](docs/services.md#github), and recorded in
  [Going public](docs/going-public.md).
- `docs/merch.md` covers the 290 mm screen print and the cut diameters on the button sheets.
- `dsp`, `3d` and `docs` have a ruleset on `main` (pull request with one approval, no force push, no deletion;
  organisation and repository admins bypass it), and the first contributor has the Write role on them.
- `composer.json`: licence field
- `TODO.md`: item 13 proposes checking Google Workspace's data processing terms and data location.
- `TODO.md`: item 12 proposes a shared CI workflow for the secret scan and the checksum-verified tool download.

### Changed

- [GitHub](docs/services.md#github) now lists the public repositories and where each contribution belongs.
- Diagram conventions: the converter column is named "A/D and D/A converter".
- Diagram conventions: device frames in loop diagrams.
- Diagram conventions: a loop such as a measurement rig is a block diagram with one column per device type, and a
  diagram of levels runs top to bottom; signal chains stay left to right.
- `TODO.md`, `docs/`: internal items are kept outside this repository, descriptions shortened
- TODO: effort estimates halved, by the user's request of 2026-11-16

### Removed

- TODO and `docs/organization.md`: inline effort estimates (public repo)

### Fixed

- [Acoustics](docs/acoustics.md) links the Forum Acusticum 2026 paper at its new address.

### Security

- `dompurify` 3.4.17 to 3.5.1 under `mermaid` in the PDF renderer, which fixes Dependabot alerts 1 and 2.

## [0.40.0] - 2026-11-07

### Added

- services: Jami messenger section

## [0.39.1] - 2026-11-05

### Added

- `AGENTS.md`, a link to `CLAUDE.md`, so Codex reads the same instructions

## [0.39.0] - 2026-11-04

### Added

- Sound reinforcement chapter 14: back-loaded horns, hybrids with a reflex chamber, and the W-bin, the scoop and
  Super Scoop and the Paraflex described from the JBL W horn plan, a Graz University of Technology thesis and
  further sources.

### Changed

- Sound reinforcement chapter 14: folded horn defined as a way of building; the 40 Hz mouth example taken from the
  JBL plan; tapped horn origin restated.
- Sound reinforcement appendix test: JBL and TH115 exempt as names.
- Sound reinforcement PDF rebuilt.

## [0.38.0] - 2026-11-04

### Added

- Sound reinforcement chapter 14: kinds of box (subwoofers, kick bins, tops, full-range), phase plugs and compression
  ratio, bandpass and horn-loaded enclosures with front-loaded, folded and tapped horns, designs from the
  sound-system scene, active and passive with ways and channels, stereo and mono.

### Changed

- Sound reinforcement chapter 14: enclosures grouped into direct radiators, bandpass and horns; horn and waveguide
  told apart.
- Sound reinforcement PDF rebuilt.

## [0.37.0] - 2026-11-04

### Added

- Sound reinforcement chapter 6: half, quarter and eighth space, with the mirror source, the gains, the unchanged
  loss with distance and the comb filter above the boundary's range.
- Sound reinforcement chapter 1: spherical spreading, the loss with distance and the effect of boundaries.

### Changed

- Sound reinforcement chapter 7: the boundary bullet links to chapter 6.

## [0.36.2] - 2026-11-04

### Changed

- Sound reinforcement chapter 1: clearer description of the pressure wave, and travelling and standing waves with a
  link to room modes.
- Sound reinforcement chapter 7: room modes are named as standing waves.

## [0.36.1] - 2026-11-04

### Changed

- Sound reinforcement chapter 1: the signal chain starts at any source, from a microphone to a drum machine, a
  turntable or a laptop, instead of at the microphone.
- Sound reinforcement chapter 20: the patch list starts at each source instead of at the microphone.

## [0.36.0] - 2026-11-04

### Added

- `docs/sound-reinforcement/09-sources.md`: instrument miking, with principles, starting positions per instrument,
  stereo pairs and the choice between pickup, DI and microphone.
- `docs/sound-reinforcement/appendix-units-abbreviations-symbols.md`: ORTF, XY and AB.

### Removed

- `TODO.md`: item 11.6, now covered by chapter 9.

## [0.35.1] - 2026-11-04

### Changed

- `docs/sound-reinforcement.md`: the intro names microphones on voices and instruments as a source in their own
  right.
- `TODO.md`: item 11.6 proposes instrument miking for chapter 9.

## [0.35.0] - 2026-11-04

### Added

- `docs/sound-reinforcement/09-sources.md`: kinds of source, electronic instruments, turntables and phono, DJ mixers
  and controllers, laptops and USB audio, and gain into the mixer.

### Changed

- Chapter 9 of the sound reinforcement handbook is renamed from "Microphones and DI" to "Microphones, instruments and
  other sources" and moves from `09-microphones.md` to `09-sources.md`.

### Removed

- `TODO.md`: item 11.6, the proposal for a chapter on electronic sources, which chapter 9 now covers.

## [0.34.1] - 2026-11-04

### Changed

- `docs/sound-reinforcement.md`: the appendix is a single contents row instead of a part of its own.

## [0.34.0] - 2026-11-04

### Added

- `docs/sound-reinforcement/appendix-units-abbreviations-symbols.md`: SI and metric units, prefixes, levels with
  their references, formula symbols and every abbreviation of the book with the chapter that explains it.
- `scripts/sound-reinforcement/tests/appendix.test.mjs`: fails when a chapter uses an abbreviation the appendix
  lacks, or when the appendix lists one no chapter uses.

### Changed

- `docs/sound-reinforcement.md`: written for crews who run their own events on their own sound systems; laws and
  regulations are European or Austrian; the appendix is in the contents.
- `scripts/sound-reinforcement/render.mjs`: appendices follow the chapters in the PDF.

## [0.33.2] - 2026-11-04

### Changed

- `docs/sound-reinforcement.md`: the handbook is written for the people behind free tekno events, not for SdWa5
  alone.

## [0.33.1] - 2026-11-04

### Changed

- `docs/sound-reinforcement.md`: the intro says plainly that anyone may use the handbook and names the electronic
  sources SdWa5 plays instead of the microphone.
- `TODO.md`: item 11.6 proposes a chapter on electronic sources.

## [0.33.0] - 2026-11-04

### Added

- `scripts/sound-reinforcement/`: builds one PDF of the sound reinforcement handbook through headless Chromium,
  with tests for the rendering and its in-document links, run by the new `sound-reinforcement` CI job.
- `docs/assets/sound-reinforcement/sdwa5-sound-reinforcement.pdf`, linked from `docs/sound-reinforcement.md`.

### Changed

- `TODO.md`: item 11.4 keeps only the EPUB edition.

## [0.32.1] - 2026-11-04

### Changed

- `TODO.md`: item 11 starts with a full read of the sound reinforcement draft before pass 2.

## [0.32.0] - 2026-11-03

### Changed

- `docs/sound-reinforcement.md` and chapters 1 to 16: the book stands on its own instead of presenting itself as a
  rewrite of Davis and Jones. The intros no longer name handbook sections they replace, the *What changed since
  1989* tables and the concordance are gone, sentences that cited the handbook stand on their own, the draft banner
  names reference literature, and Davis and Jones remains one entry in each chapter's sources.
- `README.md`: the entry for the sound reinforcement handbook describes the book itself.

## [0.31.0] - 2026-11-03

### Added

- `docs/sound-reinforcement/`: chapters 17 to 20 (power, grounding and safety; stage monitoring; control and sync;
  system design and tuning) as a pass-1 draft, written as a standalone book with Davis and Jones as one reference
  among the sources.

## [0.30.0] - 2026-11-03

### Added

- `docs/sound-reinforcement/`: chapters 13 to 16 (power amplifiers; loudspeakers; cables, connectors and networks;
  measurement) as a pass-1 draft.

## [0.29.0] - 2026-11-03

### Added

- `docs/sound-reinforcement/`: chapters 8 to 12 (specifications; microphones and DI; wireless; mixing consoles;
  signal processing) as a pass-1 draft.
- TODO: item 11.4, a short formula collection of the sound reinforcement handbook.

## [0.28.0] - 2026-11-03

### Added

- `docs/sound-reinforcement/`: chapters 5 to 7 (hearing; sound outdoors; sound indoors) as a pass-1 draft.

## [0.27.0] - 2026-11-03

### Added

- `docs/sound-reinforcement.md`: index of a modern sound reinforcement handbook with contents, conventions and a
  concordance to Davis & Jones 1989.
- `docs/sound-reinforcement/`: chapters 1 to 4 (signals and systems; frequency, phase and time; decibels, levels
  and loudness; dynamic range, headroom and gain structure) as a pass-1 draft.
- TODO: item 11, sound reinforcement pass 2.

## [0.26.2] - 2026-11-03

### Added

- TODO: item 9, mark the AI-agent OAuth clients agentic by 11.11.2026, and item 10, a general ERP/CRM frontend for Dolibarr.

## [0.26.1] - 2026-10-26

### Changed

- `docs/services.md`: BankSync 1.4.0, purchase invoices, Beleg queue and REST API.

## [0.26.0] - 2026-10-26

### Added

- `CLAUDE.md` with the rule that every Dolibarr change ships with its REST API.

## [0.25.0] - 2026-10-20

### Added

- `docs/acoustics.md` splits the absorption coefficients of the Sound Reinforcement Handbook's Table 6-1 into
  reflected, absorbed and transmitted shares at the ten ISO 266 octave bands, 31.5, 63, 125, 250 and 500 Hz, and
  1, 2, 4, 8 and 16 kHz, and adds an open window and a sand-filled timber wall. The added bands use measured
  transmission where available and absorption estimates that combine interpolation with comparable measured
  specimens, weighted by errors measured on 90 database specimens. Estimates are explicitly marked. Four embedded
  graphs plot the percentage shares against logarithmic frequency, with a solid, smoothly interpolated curve
  without point markers, with direct names and pink noise averages. Labels at the same visible endpoint
  height are ordered by that average, largest first. Identical curves share a labelled block; the transmission
  graphs have five distinct curves for nineteen materials. Material and thickness use separate table columns.
  The transmission and absorbed curves include additional source
  frequencies from the plaster, pine, concrete and brick tests while retaining the ten table anchors and axis
  labels. No finer absorption measurements are implied. Dimensions use metric units throughout. Transmitted
  shares appear in two graphs with a highlighted 2.5 % upper limit, one linear and one logarithmic. Both omit the 100 %
  open window so the other 19 materials, reaching about 1.98 %, remain visible; the window stays in the tables
  and the reflected and absorbed graphs. Curves use unrounded, uncapped inputs to avoid artificial steps;
  the tables retain their rounding and display limits. Modified Akima interpolation keeps every transmission
  input while avoiding the flat stair treads that PCHIP draws between equal readings.
- `scripts/acoustics/` generates `docs/acoustics.md` and its graphs from `data.py` and a template. Its unittest
  suite runs in a new `acoustics` CI job against hash-pinned matplotlib, scipy and numpy on Python 3.12.
  `measure_weights.py` reproduces the absorption-weight study from an identified database snapshot.

## [0.24.0] - 2026-10-20

### Added

- `docs/statuten-entwurf.md`, a draft amendment of the statutes with the Sitz in Hof bei Salzburg, branches
  intended and cooperation abroad, a gender clause, a member's right to refuse acts that put them at risk in
  place of the Vorstand's final say, one chair rule, the election of the Vorstand by the Generalversammlung,
  GV approval of co-opted Vorstand members and of auditors' contracts, admission by the Generalversammlung,
  expulsion only for an important reason with an appeal to the Generalversammlung, digital form first,
  virtual or hybrid Generalversammlungen under the VirtGesG, dissolution by two thirds of the
  Generalversammlung with Vorstand consent and corrected cross-references.
- `TODO.md` item 6 tracks passing and filing the amendment, the deferred auditor election, a German sister e.V.,
  liability insurance, the Zustellanschrift notification and the follow-ups after registration.
- `docs/services.md` describes the Verein's Paperless-ngx archive at paper.sdwa5.org.
- The Dolibarr module repository `sdwa5-pmtools` is listed and ignored as a sibling checkout.
- A checksum-verified CI tool installer and regression tests for valid archives, modified archives,
  failed downloads and preservation of an existing installation after failed verification.

### Changed

- `docs/statuten.md` lists seven defects in the filed version instead of four.
- `docs/organization.md` records the auditor conflict as accepted for now, with the election deferred.
- `docs/services.md` describes ticket closing through `sync-pm.sh` and the PmTools module.
- GitHub Actions references use upstream commit SHAs and checkouts do not persist credentials.
- Required public sibling repositories are cloned anonymously, and a failed clone fails the link check.
- lychee 0.24.2 and gitleaks 8.30.1 archives are verified against committed SHA-256 values before extraction.
- README and publication guidance describe CI dependency verification and credential boundaries.

## [0.23.1] - 2026-10-15

### Changed

- The Dolibarr backlog is described as tickets rather than tasks.

## [0.23.0] - 2026-10-15

### Added

- `docs/going-public.md` gains "Rules that carry over to the next repository", the general lessons
  of both audits without names or account state, and names the sweep script that automates part of
  them.

### Fixed

- `docs/going-public.md` points at the right item of `sdwa5-vps/TODO.md` for the restorable deleted
  repositories.

## [0.22.6] - 2026-10-12

### Security

- `docs/services.md` records that accounts not in use are disabled until they are needed.

## [0.22.5] - 2026-10-12

### Security

- **Which accounts are in use is no longer written down.** `docs/services.md` loses the usage facts
  for Dolibarr and Vaultwarden and says why. Older entries of this file lose the same facts and the
  account counts.
- **`docs/google-workspace.md` names no mailbox for the backup folder and no sole administrator.** Its
  2026-09-15 paragraph now says where the address still appears and why.
- **`docs/going-public.md`** describes the 2026-09-12 finding without its counts and records the
  2026-10-12 sweep, which found the same facts standing in `sdwa5-vps` and left the history as it is.

## [0.22.4] - 2026-10-12

### Changed

- `docs/going-public.md` states that "No security by obscurity" does not oblige anything to be
  published. A detail goes public when a reader needs it, and vault internals stay inside the vault.

## [0.22.3] - 2026-10-06

### Fixed

- `docs/services.md` describes the PayPal sync as live in dry run at BankSync v1.2.0 instead of not yet deployed.

## [0.22.2] - 2026-10-05

### Changed

- The PhpStorm project config holds the settings of both machines. It carries the `sdwa5-3d` source, test and
  include paths and the PHPUnit configuration, and the excludes of the removed `trackdsp` checkout are gone.

## [0.22.1] - 2026-10-05

### Changed

- The external link check runs weekly on Mondays instead of nightly.

### Fixed

- The external link check excludes `sdwa5-dsp`, whose missing exclude made the run of 2026-10-05 fail. Both
  link jobs now take the sibling repositories from one list.

## [0.22.0] - 2026-10-05

### Added

- `docs/services.md` describes the PayPal sync through the BankSync fork, built but not live yet.
- `README.md` lists `sdwa5-banksync` among the sub-repositories.
- `docs/organization.md` records that Revolut is ruled out and the SEPA, IBAN and card gaps of a
  PayPal-only Verein as proposals.

### Changed

- `.gitignore` covers the nested `sdwa5-banksync` checkout.

## [0.21.0] - 2026-10-05

### Changed

- `trackdsp` is now `sdwa5-dsp`, published as `SdWa5/dsp`. It is linked from `README.md`, gitignored and
  registered as a VCS root under its new name, and the docs workflow checks it out for the link check like the
  other two siblings.
- `docs/going-public.md` covers the fourth repository, with its two redactions, its licence, the lock dialog and its publication.
- The `README.md` entry for `sdwa5-dsp` names the gain riders, measurements and Auto EQ.

## [0.20.0] - 2026-10-01

### Added

- `TODO.md` item 5 plans a mapping engine inspired by Mapshroom and Resolume. Its USPs are a camera video
  feedback loop and a doubled perspective correction, and it is to be controllable from a browser and a phone.

## [0.19.0] - 2026-09-30

### Changed

- [docs/going-public.md](docs/going-public.md) records the flip. All three repositories went public on
  2026-09-30, after a last scan of every blob, every commit message and the 37 Actions log archives.
- It records the identity regression of 2026-09-29 as well. Four `sdwa5-3d` commits carried the business
  address and were rewritten and republished on 2026-09-30, with the `HEAD` tree unchanged, and an
  `includeIf` in the global git config now pins the noreply identity for every clone under `sdwa5/`.
- The `ssh-hardening.md` re-read is done. One sentence stays, and the stale one is fixed in `sdwa5-vps`
  1.50.1.

### Fixed

- Two places said the authorship trailers stay, although they were removed on 2026-09-15 and none is
  left in any of the three histories.

### Removed

- The go-public item from `TODO.md`, because it is done. The later items move up by one.

## [0.18.0] - 2026-09-30

### Added

- `trackdsp` sits next to `sdwa5-vps` and `sdwa5-3d` as a nested repository. It is gitignored,
  registered as a VCS root in `.idea/vcs.xml` and listed in `README.md` without a link, because it
  lives outside the SdWa5 organization and CI cannot clone it for the link check.

## [0.17.0] - 2026-09-16

### Added

- **[docs/going-public.md](docs/going-public.md) now measures the plugin carve-out instead of
  assuming it.** The four plugin directories `sdwa5-vps` carries as source declare MIT in their own
  `composer.json`, so republishing them is permitted. The carve-out's wording stays, because it also
  has to cover whatever gets vendored next.
- A note that the same measurement found five further plugins active on the shop that no repository
  records, and that this belongs in `sdwa5-vps/TODO.md` rather than on a disclosure page.

## [0.16.0] - 2026-09-15

### Added

- **`docs/services.md` records that the VPS now hosts a site for someone else.** The artist website
  Chimo Diazz gets `chimodiazz.sdwa5.org`, and the section says plainly that this is a favour rather
  than an SdWa5 service, that the association's Impressum ends up attached to content it does not
  write, and who owns which half of the work. The technical side lives in
  [`sdwa5-vps/docs/chimodiazz.md`](sdwa5-vps/docs/chimodiazz.md).

## [0.15.0] - 2026-09-15

### Security

- **The fifth history rewrite ran, over all three repositories.** The authorship trailers came out of
  every commit message, `.idea/scopes` out of every commit of this repository, and in `sdwa5-vps` two
  real secrets and six people's names out of theirs. One `git-filter-repo` run each, messages and
  contents together.
- **The trailers came out through a message callback rather than a text replacement**, because a
  replacement only empties the text and leaves the blank line behind. The callback drops whole lines
  and trims what they leave, and it is scoped to Claude and Anthropic so an attribution line naming a
  human would survive. There was none.
- **The content is provably untouched in all three.** Commit counts are 71, 166 and 147 before and
  after, and the trees at `HEAD` are `d95e57c5`, `c586aec3` and `2f562d25` before and after, so only
  commit objects changed. The working trees had been corrected by ordinary commits first, precisely so
  that this invariant could hold while content was still leaving the history.
- **All three were republished rather than force-pushed.** Verified afterwards: every probe term
  returns zero over every blob and every commit message, the two removed paths appear in no commit, a
  pre-rewrite SHA answers `not our ref`, and a control fetch of `main` succeeds. `sdwa5-vps` is 184
  tests green with shellcheck clean and this repository's link check reports no errors.

### Changed

- `docs/going-public.md` records how the pass was run and what proves it, and `TODO.md` carries the
  result of the audit of the two repositories that had not had one.

## [0.14.1] - 2026-09-15

### Changed

- **`.claude/` is gitignored, like it already was in `sdwa5-3d`.** The project settings file exists
  only to switch off the authorship attribution, so committing it would disclose exactly what the
  same day's rewrite removed from every commit message.

## [0.14.0] - 2026-09-15

### Security

- **The authorship trailers are being removed, which reverses a decision taken the same day.** The
  first answer was to keep them. The owner decided otherwise, and the deciding argument is ordering:
  a trailer is permanent in every public clone the moment a repository is published, so it is cheap
  to remove now and impossible to remove later. Measured before removal: of the three repositories'
  376 commits, 225 carried an attribution line and 211 a session link, naming 31 distinct sittings,
  and no attribution line ever named a human.
- **`.idea/scopes` named an unrelated employer and is untracked.** Two PhpStorm scope definitions
  pointed at `htdocs/…` paths that do not exist in this repository, and the file sat in 66 of 67
  commits. That association is exactly what two history rewrites and a repository move were run to
  remove from the commit headers, and it survived in a tracked file where no scanner would ever flag
  it, because a company name is not a credential. The file held nothing else, so it goes rather than
  gets edited, and the history goes with it.
- **`pull_request` is no longer a trigger.** A fork's pull request would spend runner time on
  attacker-supplied Markdown. No step interpolates `github.event.*` into a shell argument, so there
  was no injection sink, but free compute for strangers buys this repository nothing.
- **The Vaultwarden posture in `docs/services.md` is down to one line.** The thinning of 2026-09-12
  removed the per-account figures and left the conclusions standing. A reachable host read next to a
  named owner, a count of weaker accounts and a stated single point of failure is a targeting
  statement whatever the figures say.
- **`docs/google-workspace.md` no longer says which mailbox carries which service credential.** One
  row made a single account the Shopware SMTP holder, the Let's Encrypt contact and the owner of the
  backup folder, in one sentence. No credential was ever in a repository; the sentence was the map.

### Changed

- **The Rechnungsprüfer conflict is stated by role rather than against a person.** The defect belongs
  to the association, and it belongs in the same amendment as the four defects in the statutes. Both
  stay published, because an association that names its own defects and fixes them stands better than
  one where somebody else finds them.
- **The two deferred board names keep their roles and dates, decided rather than defaulted.** The
  point of deferring was that this repository should not be the publisher, not that the names become
  unfindable, and the ZVR number is in the shop's Impressum by law. Recorded so the question does not
  come up a third time.
- **`.idea/` is named in the licence split.** It was 15 of the 30 tracked files and fell under
  neither clause, while `LICENSE-docs` delegates its own scope back to the README.

### Added

- **`docs/going-public.md` carries the 2026-09-15 audit of this repository and of `sdwa5-vps`**, the
  same four passes `sdwa5-3d` had. It opens with a correction to the method, because the earlier runs
  described as "without the allowlist" were not: gitleaks reads a `.gitleaks.toml` found in the scan
  target even without `--config`, and the export carried one. Repeating them properly is what turned
  the `sdwa5-vps` result from clean to not clean.

## [0.13.4] - 2026-09-15

### Changed

- **The authorship trailers stay, decided 2026-09-15, and that was the last open item before the
  flip.** `docs/going-public.md` had the question down as a property of `sdwa5-3d` alone and with
  figures that a later push had overtaken. Re-measured across all three repositories: 122 of 164
  commit messages in `sdwa5-3d`, 69 of 143 in `sdwa5-vps` and 33 of 65 here, with 18, 18 and 13
  distinct session ids. So a decision for one repository would have come back twice.
- **The session URLs were checked rather than assumed.** Fetched without a session cookie one answers
  HTTP 403, so it is an opaque identifier and not a readable transcript. What publication discloses is
  that the work was AI-assisted and how many sittings it took, and none of it is in file contents.
- **Kept, because the attribution was the honest answer to how this work was made**, and a set of
  repositories that has just been through four rewrites to make its own record true is the wrong place
  to understate authorship. The alternative was a fifth rewrite across three repositories and three
  more republish cycles, each carrying the risk the 2026-09-15 pass demonstrated when it rewrote
  another session's in-flight branch along the way.
- `TODO.md` and `docs/going-public.md` now both say that nothing blocks the flip.

## [0.13.3] - 2026-09-15

### Security

- **The fourth history rewrite ran, so the PSL decision is real rather than cosmetic.** 0.13.1 narrowed
  the claim on `docs/going-public.md` to the working tree and left the history as an open decision.
  Both statements stood in 28 of `sdwa5-3d`'s 162 commits, in two of its commit messages and in two
  commits of this repository, so publishing either repository would have published them whatever the
  tree said. `git-filter-repo` ran over file contents and commit messages together, with 13
  replacements.
- **The content is provably untouched in both.** The commit counts are 162 and 61 before and after,
  and the tree at `HEAD` is `d440b3e8` and `37d1beed` before and after, so only commit objects changed.
- **Both were republished rather than force-pushed**, by renaming the repository, creating it empty,
  pushing, confirming the tip and then deleting the old one. A force-push leaves the pre-rewrite
  commits reachable by SHA in GitHub's cache; recreating leaves no cache. Verified in both afterwards:
  seven probe phrases return zero matches over every blob and every message, a pre-rewrite SHA answers
  `not our ref`, and a control fetch of `main` succeeds.
- **`sdwa5-vps` was deliberately not touched**, because another session was working in it at the time.
  It carries none of the affected text, measured the same day over all 141 of its commits.

### Changed

- `TODO.md` records the rewrite under "configure repos as public". The one item still open before the
  flip is the authorship trailers in 119 of `sdwa5-3d`'s commit messages.

## [0.13.2] - 2026-09-15

### Changed

- **`docs/services.md`: the ERP is no longer only the accounting system.** It now also holds the
  organization's operational backlog in the Projects module, written in from a gitignored spec by
  `sdwa5-vps/tools/dolibarr/sync-pm.sh`. The split is stated so it is not re-derived later: the
  repositories' `TODO.md` files stay technical, and purchases, deadlines, event settlements and
  Verein administration live in the ERP.

## [0.13.1] - 2026-09-14

### Fixed

- **This repository's 0.13.0 entry and `docs/going-public.md` both quoted the PSL inference while
  recording its removal**, which is the failure that page already has a lesson about. The quote is
  gone from both.
- **The same page claimed more than had happened.** `sdwa5-3d` 0.117.0 cleaned the two files it named
  and left the assertion standing in that repository's changelog and in `docs/sources.md`, which is
  the file the third-party section was written about. Finished in `sdwa5-3d` 0.117.1, and the claim
  here now says working tree where it used to say removed.
- **The history is now stated as an open decision rather than left implied.** Both PSL statements
  stand in 28 of `sdwa5-3d`'s 160 commits and one of them in a commit message, measured 2026-09-14.
  Nothing is exposed while the repository is private, so the choice is a fourth rewrite before the
  flip or an explicit decision to keep them. `TODO.md` carries it next to the authorship trailers.

## [0.13.0] - 2026-09-14

### Added

- **`docs/going-public.md` gains a section on what changes at the flip itself**, which the page never
  had, because everything on it until now was about content rather than behaviour. Two things were
  checked for `sdwa5-3d` and both are written up. Its workflow has no `pull_request` trigger and reads
  no `secrets`, so a stranger's fork cannot make it execute anything once the repository is public.
  And 119 of its 158 commit messages carry an authorship trailer with a session URL, 16 distinct ones,
  which becomes public with the repository and is the one item on that page nobody has decided.

### Changed

- **The `sepp` decision covered a nickname and not the full name, which is also in the history.**
  `sdwa5-3d/TODO.md` names the owner of the second van in full, in the working tree and in 78 of that
  repository's 158 commits. It surfaced on 2026-09-14 through a sweep for common given names rather
  than through the redaction patterns, which had no reason to carry it. Kept on the same ground as the
  nickname, decided the same day, so no fourth history rewrite is needed.
- **PSL's inventory is no longer inferred from what they bring to one event.** The third-party section
  cleared `sdwa5-3d/docs/sources.md` and named the GMSS owner and the Innschleife crew as content.
  PSL are a rental company who were never asked, and `rosters/psl-next-event.yaml` had turned a
  statement about one load-out into a floor on their stock. Corrected in `sdwa5-3d` 0.117.0, and the
  reasoning is recorded here.
- **The same section now says that the clearance covers one file while the content is in fifteen
  more**, namely `rosters/`, `docs/requests.md`, `docs/scenes.md`, `TODO.md`, `CHANGELOG.md` and about
  twenty spec files. That part is the same shape as `sources.md` and needs no further decision,
  because the two crews cleared their inventory rather than one document.
- **The 2026-09-13 rewrite is verified rather than asserted.** All 22 replacement patterns were run
  over the full history of the pre-rewrite backup and of the current repository, contents and commit
  messages together. The backup answers with 8 patterns matching, one of them 25 times, which is what
  proves the test works, and `sdwa5-3d` answers with zero across all 158 commits.
- **A second lesson joins the one about notes quoting what they redact.** An allowlist can exempt
  tracked files while its own comment says it does not, which is what `sdwa5-3d/.gitleaks.toml` did to
  four committed files under `.ddev/` for as long as it existed. Running the scanner once with the
  allowlist off is the cheap check.

## [0.12.0] - 2026-09-14

### Fixed

- **The nightly `links-external` job had never passed, and its failure mail is most of what looks
  like GitHub Actions running at random.** Measured on run `34830869821`: exit code 2 on three
  errors, all of them links to the sibling *directories* themselves, written as
  ``[sdwa5-vps](sdwa5-vps)`` and ``[sdwa5-3d](sdwa5-3d)``, twice in `README.md` and once in this
  file. Both jobs excluded the siblings as `--exclude sdwa5-vps/`, but lychee matches `--exclude` as
  a regular expression against
  the resolved URI, and a link to a bare directory produces a URI with no trailing slash. So the
  pattern matched `sdwa5-vps/docs/caddy.md` and missed `sdwa5-vps`. The trailing slash is gone from
  both jobs.
- **Why `links` stayed green while `links-external` went red on the same files.** `links` checks the
  siblings out first, and `actions/checkout` leaves the directory behind even when the fetch fails,
  so the bare link resolves there. `links-external` checks out nothing, so it does not. The
  behaviour is recorded next to the loop that builds the exclusions.

### Changed

- The `schedule` trigger now records that its time is a request rather than a promise. Measured on
  the same run: `23 4 * * *` asked for 04:23 UTC and the run started at 09:59 UTC, 5 h 36 m late.
  GitHub queues scheduled events and drops them under load, so a failure mail from this workflow
  says nothing about the hour it names, and a missing night is not evidence of a fault.
- `TODO.md` no longer claims that CI is blocked account-wide on billing. That was measured on
  2026-09-08 and stopped being true: runs execute and complete in all three repositories from
  2026-09-13 onwards. What going public still buys is unmetered minutes and a four-core runner in
  place of a private repository's two, and the first executed `sdwa5-3d` push is the evidence for
  why the core count matters.

## [0.11.1] - 2026-09-14

### Fixed

- `docs/going-public.md` still claimed in the present tense that the shop's Impressum publishes the
  old address. **It stopped being true on 2026-09-14**, when the storefront was updated. Both
  sentences are now in the past tense and the closing note records what a fetch of each page finds,
  which is Egitlweg 6 and no trace of the old address. A document about what is safe to publish is
  the last place an untrue present-tense claim belongs.

## [0.11.0] - 2026-09-14

### Added

- **[`docs/statuten.md`](docs/statuten.md)**, the full statutes as a Markdown reading copy, converted
  from `Vereinsstatuten.docx` and checked page by page against the stamped scan. The authoritative
  version stays the stamped scan; the file says so. `docs/organization.md` links to it.

### Fixed

- **Paragraph citations of the statutes were one paragraph too high, in this repository's plan
  documents and in two letters drafted for the Vereinsbehörde.** Word carries the numbering as
  automatic list numbering, so the text holds none of it, and the first reconstruction put the
  Vorstand at § 11. It is **§ 10**. Corrected: the Vorstand's meeting rules are § 10 Abs. 4 to 6 and
  not § 11, the signature rule is **§ 12 Abs. 2** and not § 11 Abs. 2, and the clause giving the
  Vorstand the last word over the Generalversammlung is **§ 8 Abs. 8** and not Abs. 9. Verified
  twice, against § 7 of the statutes, which states their own structure, and against all seven pages
  of the stamped scan.

### Notes

- **The filed statutes carry the same off-by-one in three of their own cross-references.** § 8
  Abs. 2 lit. d and lit. e cite "§ 11 Abs. 2" and § 13 Abs. 3 cites "§ 11 Abs. 8 bis 10"; all three
  mean the Vorstand at § 10, and § 11 has no such clauses. The template they were adapted from
  evidently had the Vorstand one paragraph further down. Together with the unfilled template line in
  § 1 Abs. 3, the § 8 Abs. 8 clause and a numbering restart in § 15, that is four defects, all listed
  in `docs/statuten.md` and all belonging in the same future amendment.

## [0.10.0] - 2026-09-14

### Changed

- **The Zustellanschrift is Egitlweg 6, 5322 Hof bei Salzburg, Österreich, since 2026-09-14**, by
  resolution of the Vorstand. `docs/organization.md` carries it and a new section
  **Address change, in progress since 2026-09-14** that keeps the two moves apart: the postal
  address has changed and is a free notification under § 14 Abs 3 VerG, while the **Sitz** is still
  Ostermiething because § 1 Abs 2 of the statutes names it and moving it is a Statutenänderung under
  § 14 Abs 1 VerG, needing a two-thirds resolution of the Generalversammlung.
- The **Registration authority** row no longer reads as permanent. Competence follows the Sitz, so
  both notifications go to Bezirkshauptmannschaft Braunau am Inn, and only after the Sitz move is
  registered does it pass to Bezirkshauptmannschaft Salzburg-Umgebung in Seekirchen am Wallersee.
- The source line now says what it actually covers. The register extract of 2026-07-04 is the source
  for every row **except** the Zustellanschrift, because the ZVR still shows the old address until
  the notification is processed.

### Added

- `docs/going-public.md`: an update stating that the disclosure reasoning for the old address carries
  over to the new one unchanged, and that `Mühlenstraße 24` stays in the history rather than earning
  a fourth rewrite. It was the lawfully published address of the Verein throughout that period, and
  every rewrite costs another force-push cycle.

### Notes

- Nothing outside the repositories has been changed yet. The storefront Impressum, Datenschutz and
  AGB pages, the Dolibarr company record, Google Workspace, PayPal and the domain registrant still
  carry the old address, and the notification to the authority has not been filed.

## [0.9.1] - 2026-09-13

### Fixed

- **`docs/going-public.md` said deleting the personal repositories "removed the cache". That conflated
  unreachable with destroyed.** GitHub restores a deleted repository within 90 days, so the record
  outlives the delete and the REST API reports 404 long before the content is gone. Six repositories
  are inside that window: the three personal ones deleted 2026-09-12 and the three `-old` ones the
  2026-09-13 rewrite deleted, each restorable until roughly 2026-12-11 with the pre-rewrite history
  intact.
- The measurement that does hold is narrower, and it is the one the threat model needed: fetching a
  pre-rewrite SHA from each new repository returns `not our ref`, with a control fetch proving the test
  itself works, so a reader holding an old hash cannot pull it. Restoring needs owner or
  organization-admin credentials, so there is no route to it from outside and no publication decision
  waits on it. Tracked as item 7.6 in `sdwa5-vps/TODO.md`.

## [0.9.0] - 2026-09-13

An independent audit of all three repositories on 2026-09-13 found that
[docs/going-public.md](docs/going-public.md) certified several items as closed that were not, and that
the file was itself one of the leaks it certified. Everything below is measured against `origin/main`
rather than reasoned from the previous notes.

### Security

- **A bare surname survived both the tree edit and the 2026-09-12 rewrite**, standing alone inside a
  parenthetical in `docs/organization.md` one line from a date the board table repeats. The redaction
  rules matched full names, so nothing matched it. It was in **40 of this repository's 45 commits** and
  in the working tree.
- **Commit messages were never rewritten.** `git-filter-repo` applies `--replace-text` to file contents
  only; messages need the separate `--replace-message`. The commit that performed the redaction
  therefore carried all three names verbatim in its own body, here and in `sdwa5-3d`.
- **The Vaultwarden redaction was undone by the sentences describing it.** `docs/going-public.md` and
  this file each still quoted a per-account figure while explaining why that figure had been removed,
  in **31 of 45 commits** and in the working tree. `sdwa5-vps`'s `TODO.md` restated the whole pairing
  with more detail than the table had ever held, which the corresponding entry there now removes.
- **A private email address sits in this repository's `TODO.md` history**, in 4 of 45 commits. Every
  rewrite so far was scoped to `sdwa5-vps`, so this one had never been looked for here.
- **The mailbox table mapped two local-parts to a board role.** `docs/google-workspace.md` now says
  "board member" instead, which is what created the join rather than the addresses themselves.
- **All three repositories were rewritten over contents and messages together** on 2026-09-13. Each
  kept its commit count and its `HEAD` tree.

### Changed

- `docs/services.md` loses the paragraph that explained why the per-account Vaultwarden figures were
  removed, because it restated them. One sentence is left, that some accounts are on PBKDF2 and only
  their holders can change that. The cipher, collection and emergency access counts go with it.
- `docs/services.md`, `CHANGELOG.md` and `docs/google-workspace.md` refer to board members and to the
  new member by role rather than by name, matching what
  <https://sdwa5.org/Impressum> publishes, which is the Obmann alone.
- `.gitleaks.toml` **stops allowlisting `^\.idea/`**, reversing the earlier decision. Every tracked
  file there and every `.idea/` path that ever held a blob is clean, so the allowlist bought nothing
  while blinding the scanner to the one directory PhpStorm writes database and SSH credentials into
  without being asked.
- `docs/going-public.md` and `TODO.md` record what the earlier passes actually achieved rather than
  what they claimed, and keep the one lesson that caught this list twice: a note documenting a
  redaction tends to quote the thing it redacted, and neither a tree scan nor `gitleaks` will see it.

## [0.8.3] - 2026-09-12

### Fixed

- **The `links` job was red the first time it ever ran, and the guard was the reason.** It tested
  `[ -d "$dir/.git" ]` to decide whether a sibling repository had been cloned, but `actions/checkout`
  creates the directory and initialises `.git` *before* it fetches, so a failed checkout leaves both
  behind with nothing under them. Both siblings reported "checked out", nothing was excluded, and
  lychee called about sixty working cross-repository links broken. It now tests
  `git -C "$dir" rev-parse --verify HEAD`, because only a fetch that succeeded produces a commit.
- Measured on run 34700494948: the sibling checkouts fail with "Not Found", because this repository's
  `GITHUB_TOKEN` cannot read a sibling repository even inside the same organization. That is the
  designed-for case, and the job's own warning already says the remedy is a `SIBLING_REPOS_TOKEN`
  secret or making the repositories public. The bug was only that the guard never noticed.

### Measured, and worth stating plainly

- **The organization has its own Actions allowance and CI runs again.** Every run in all three
  repositories had failed in 3 to 5 seconds since 2026-09-08 with "recent account payments have
  failed", which was the personal account's exhausted balance. Since the move to `SdWa5`, `secrets`
  passes in 8 to 11 seconds and `static` in 40. So going public is no longer what unblocks CI. It
  still buys unlimited minutes and 4-core runners rather than 2.

## [0.8.2] - 2026-09-12

### Security

- **The board members' names are out of the history, not just out of the tree.** 41 commits rewritten,
  tree hash unchanged at `7f99283f`, commit count 41 before and after. Zero commits now contain either
  Obmann-Stellvertreter's name, the former Obmann-Stellvertreterin's, or the Vaultwarden KDF and item
  values. `Mühlenstraße 24` is kept in 39 of the 41 and `Stefan Ripper` in 39, both on purpose, because
  <https://sdwa5.org/Impressum> publishes them by law.
- `sdwa5-vps` went the same way in 1.31.1: 117 commits, tree hash unchanged at `e49d1314`, zero names,
  the address kept in all 117, and `.gitleaks.toml`'s allowlisted commit `9f800d7` still reachable, so
  the secret scan is unaffected. `SdWa5/3d` needed no rewrite, carrying none of the three names in any
  of its 152 commits.

## [0.8.1] - 2026-09-12

### Fixed

- **The notes documenting the name redaction named the people being redacted.** `CHANGELOG.md`,
  `TODO.md` and `docs/going-public.md` carried all three names across eleven lines, written in the same
  change that took them out of `docs/organization.md`. So the tree was not clean and neither would the
  history have been. They now read as roles. The redactor grew a catch-all pass for exactly this,
  because its shaped rules only knew the table and prose forms the names had in `organization.md`, and
  loose prose in a changelog matches none of them.

## [0.8.0] - 2026-09-12

Every open decision in `docs/going-public.md` is made. Two of them reverse what that file used to
recommend, because the shop's own Impressum publishes more than the analysis assumed.

### Added

- **A licence, in all three repositories.** MIT in `LICENSE` for code and configuration, CC BY-SA 4.0
  in `LICENSE-docs` for prose, documentation and data, with each `README.md` naming which directories
  fall on which side. The root `README.md` said "No license specified — all rights reserved", which
  published unchanged would have meant a reader may reuse nothing, not a diagram, not a script, not a
  spec.
- Two carve-outs are stated rather than left implied. `sdwa5-vps/shopware-html-data/` is
  store-installed Shopware plugin content under its vendors' own terms, and any mesh a `sdwa5-3d` spec
  reaches through `mesh_override` is third-party CAD, deliberately uncommitted, with its provenance in
  that repository's `docs/sources.md`.

### Changed

- **Two board members' names defer to the ZVR register, and the Obmann's does not.** The two
  Obmann-Stellvertreter are replaced by their roles in `docs/organization.md` and
  `docs/google-workspace.md`, because <https://sdwa5.org/Impressum> does **not** name them, so this
  repository would have been the only publisher. `Stefan Ripper` stays, because that Impressum names
  him as Obmann by law and he authored all 304 commits, so removing it from three documents would
  change nothing a reader could not already see.
- **The former board member is gone entirely**, name and dates. She left in 2024 and the current ZVR
  extract does not list her either.
- **The Vaultwarden table loses its KDF and Items columns** and keeps one sentence, that some
  accounts are on PBKDF2 and only their holders can change that. The pairing was the finding rather
  than either figure: beside a reachable `vault.sdwa5.org`, a row naming which active account holds
  how many items on the weaker KDF names the soft target and prices it.

### Fixed

- **The recommendation to remove the residential address was wrong, and the address stays.**
  <https://sdwa5.org/Impressum> publishes `Mühlenstraße 24` today and an Austrian webshop is required
  by law to state a Zustellanschrift, so taking it out of git while the shop publishes it is theatre.
  It is in all 115 commits of `sdwa5-vps` for that reason. What did come out is the `c/o <name>`
  prefix, so the repositories no longer say whose home it is, which the Impressum does not say either.

### Measured, and worth stating plainly

- **The trees are clean and the histories are not, which is the same trap the email address set.**
  The two Obmann-Stellvertreter remain in 32 of this repository's 37 commits and 95 of
  `sdwa5-vps`'s 115, the former Obmann-Stellvertreterin in 32 of this repository's, and the Vaultwarden values in
  23. A rewrite over both is prepared and was refused three times by the environment's
  `[Git Destructive]` guard, so it is outstanding. `SdWa5/3d` needs none. This is the only item left
  that cannot be done after the repositories are public.

## [0.7.4] - 2026-09-12

### Changed

- **The three repositories live in the [SdWa5](https://github.com/SdWa5) organization**, moved there
  on 2026-09-12 as [docs](https://github.com/SdWa5/docs), [vps](https://github.com/SdWa5/vps) and
  [3d](https://github.com/SdWa5/3d). The organization belongs to the Verein rather than to a personal
  account, with `mail@sdwa5.org` as its contact address, that being the existing Workspace group
  rather than one of the two addresses the plan named, which `docs/google-workspace.md` records as not
  existing yet.
- **Moved by a fresh push and not by GitHub's transfer function**, which is what actually removed the
  cached pre-rewrite commits of both history rewrites. Three empty repositories were created and
  pushed into, then the three personal originals were deleted. Verified: each new `main` matches its
  local `HEAD`, zero commits on `SdWa5/vps` hold the private address, and all three old paths answer
  "Not Found".

### Fixed

- **Three places pointed at repository paths that the deletion turned into 404s**, and one of them was
  a broken build rather than a broken link. `.github/workflows/docs.yml` checked out
  `bestcodename/sdwa5-vps` and `bestcodename/sdwa5-3d` for the cross-repository link check, and now
  checks out `SdWa5/vps` and `SdWa5/3d`. `lychee.toml` excluded `^https://github\.com/bestcodename/`
  from link checking because those repositories were private, and now excludes
  `^https://github\.com/SdWa5/` for the same reason. `docs/services.md` listed two repositories under
  the personal account and now lists all three under the organization, with why they were pushed
  rather than transferred.

## [0.7.3] - 2026-09-12

### Changed

- **The repositories are to be published by a fresh push into the `sdwa5` organization, never by
  GitHub's transfer function**, and `docs/going-public.md` and `TODO.md` now say so. A transfer moves
  the same repository and the same object store, so it would carry every cached pre-rewrite commit
  into the new organization and quietly undo both history rewrites. A force-pushed commit stays
  reachable by its SHA until GitHub garbage-collects, and that has no schedule worth planning around,
  since it is triggered by repository maintenance rather than by a clock. Creating the repository
  empty and pushing clears the residue and performs the move in one action.
- Measured on 2026-09-12, nothing is lost by publishing that way: all three repositories are private
  with **0 forks, 0 tags and 0 releases**, no pull requests and no issues, at 54 KB, 6380 KB and
  980 KB. What goes is the Actions run history, every run of which failed on billing, and one
  stargazer on `sdwa5-vps`.
- Stated plainly in both files: **nothing is exposed while the repositories are private**, because an
  unreachable object is unreachable to anyone without access to the repository. The risk is entirely
  one of ordering.

## [0.7.2] - 2026-09-12

### Fixed

- **0.7.0's "no commit carries a private or a business email address any more" is true of the commit
  identities and false of the file contents, and `docs/going-public.md` now says so.** That rewrite
  replaced the author and committer fields of every commit, which is a different thing from what a
  file says. Measured on 2026-09-12 in `sdwa5-vps`: the current tree is clean, and **74 of the 113
  commits still contain the private address**, in all five files at once — `README.md`,
  `monitoring/lib.sh`, `.env.example`, `docs/monitoring.md` and `docs/infrastructure.md`. The earliest
  carrying commit is the first on the branch and the latest is 1.5.0 on 2026-09-01. `gitleaks` does
  not catch it and never would, because an email address is not a credential.
- **It is fixed the same day, in `sdwa5-vps` 1.30.0.** The address was removed from all 74 commits
  together with its separator rather than substituted, because on every line it stood next to
  `ripper@sdwa5.org` as the second recipient. Verified afterwards: `HEAD`'s tree hash unchanged at
  `c887c215`, 113 commits before and after, zero commits reachable from `origin/main` holding it, and
  no doubled recipient anywhere. `docs/going-public.md` now records the work items as done and names
  the one step that is left, which belongs to GitHub rather than to git: a force-pushed commit stays
  reachable by SHA until the repository is garbage-collected.

### Changed

- **The third-party question in `docs/going-public.md` is decided, and the decision is to publish.**
  The owner of GMSS and the Innschleife crew are both known personally to the association's owner, who
  states that neither objects to their inventory being public. The content was checked at the same
  time rather than taken on trust: all 60 distinct quoted strings in `sdwa5-3d/docs/sources.md` are
  dimension enumerations, cabinet names or phrases out of a published datasheet, with no opinion, no
  third person, no price and no commercial term in any of them.
- **The manufacturer specifications were examined and are not a publishing risk**, which was the
  question that prompted this. Dimensions, weights and performance figures are facts and carry no
  copyright; what a datasheet protects is its prose, its drawings and its photographs, and
  `sdwa5-3d` commits none of those. Verified: zero PDFs, zero images, zero CAD and zero meshes are
  tracked in that repository, and the longest quoted string anywhere in its specs is a single line of
  figures. The genuine licence questions there attach to the *open* designs rather than to the
  commercial ones, because those are the ones whose CAD was written by somebody else, and that CAD
  lives outside git under an ignored `meshes/` on purpose.

## [0.7.1] - 2026-09-11

### Changed

- **Every job states a `timeout-minutes`, and the workflow states a `concurrency` group.** GitHub's default
  timeout is 360 minutes, and that default is what let `sdwa5-3d`'s `full` job burn roughly 1644 minutes across
  three nightly runs in September before anybody saw a log, because a job cancelled at the ceiling reports only
  that it was cancelled. The concurrency group cancels a superseded push. It is deliberately **not** applied on
  `main`, because a merge commit's green run is what a release is judged by.
  On `main` that also stops a push cancelling the nightly external link check mid-flight.

  Nothing here is expensive — this repository's runs are well under a minute — so the change is about the rule being the same
  in all three SdWa5 repositories rather than about the minutes.


## [0.7.0] - 2026-09-08

### Security

- **All three repository histories were rewritten, so no commit carries a private or a business email
  address any more.** Before: 95 commits in `sdwa5-vps` authored and committed as a private address on
  a third-party provider, and 162 across `sdwa5` and `sdwa5-3d` as a work address on a business
  domain. Publishing a repository publishes every one of them, so this was the only item in
  `docs/going-public.md` whose window closed the moment the repositories went public. Every commit
  now carries `Stefan Ripper <7108645+bestcodename@users.noreply.github.com>` as author and committer,
  verified on GitHub as well as locally, and the commits are still attributed to the `bestcodename`
  account so the contribution graph survived.
- **The content is provably untouched.** The tree hash at `HEAD` is identical to its pre-rewrite value
  in all three repositories, `dbbe151333fb`, `e7d94eebd0ad` and `1981e6b43b7b`, so only the commit
  objects changed.
- `sdwa5-vps` carried a **local** `user.email` override set to the private address, which is why that
  repository's commits differed from the other two, and the next commit would have reintroduced
  exactly what the rewrite removed. All three now set the noreply address as a local identity, and the
  machine's global identity is deliberately left alone because the work address is correct for other
  projects.
- `/opt/docker` on the VPS was moved with `fetch` plus `reset --hard` and **never a re-clone**, because
  it holds the untracked runtime state of the whole stack with `minecraft-data` alone at 6.9 GiB.
  Verified afterwards: the 6.9 GiB is still there, the rotated `server.properties` is still there, the
  tree is clean, and all eight health checks are green.

### Added

- `docs/going-public.md` records how it was done, so it is repeatable: `git-filter-repo` as a single
  script needing no installation, a two-line mailmap built from the repositories themselves rather
  than typed out, bare backups of all three first, and a force push per repository with a
  `--force-with-lease` on its exact pre-rewrite commit, so a concurrent push elsewhere would have
  aborted it rather than been overwritten.

## [0.6.1] - 2026-09-08

### Fixed

- **"Four copies of `AmpLimiterCalc.csv`" overstated what was measured**, in 0.5.0 and in `TODO.md`.
  Re-measured: the four files share a name but have **three distinct sizes**, 7700, 7718 and 7432
  bytes with the last appearing twice at the same timestamp. So three are hand-kept versions and only
  one pair is a true duplicate. That is stronger evidence for the drift the repository-as-master
  decision is meant to remove, not weaker, because somebody is versioning by duplicating a filename.
  It also changes the remedy from a delete into a reading job.
- Dropped the claim that both `Drivers.csv` and `drivers.csv` sit in that folder. Both were listed
  earlier in the day and only `drivers.csv` is present now, at 554 bytes, so the pair is not something
  to assert. Deleting or renaming anything there needs a write scope in any case, since the `SdWa5:`
  remote is `scope = drive.readonly`.

## [0.6.0] - 2026-09-08

### Added

- [docs/going-public.md](docs/going-public.md), the half of the go-public content check that a scanner
  cannot do. The credential half is done and gated in CI, and all three repositories are clean in tree
  and history. This is the list of things that are not credentials and would still become
  world-readable, each with its evidence and a recommendation. The file deliberately describes each
  item without reproducing the address, name or value, because it is published too.
- **The finding that matters most is the commit identities.** Measured: all 95 commits in `sdwa5-vps`
  are authored and committed as a private address on a third-party provider, and 162 across `sdwa5`
  and `sdwa5-3d` as a work address on a business domain. No file change touches that, only a history
  rewrite does, and that is practical only while the repositories are private with two clones each and
  no forks. It is the one item on the list whose window is closing.
- The rest are recorded as decisions: a private residential address and a former board member's name
  in `docs/organization.md`, both of which the public ZVR register also carries; the per-account
  Vaultwarden KDF and item counts in `docs/services.md`, which are anonymised but read differently
  next to three named board members and a reachable `vault.sdwa5.org`; roughly 40 attributions and 49
  quotations of another sound system owner's private messages about their own gear in
  `sdwa5-3d/docs/sources.md`; and four Minecraft pseudonyms with their UUIDs.
- Recorded that the published infrastructure detail is deliberate, since `TODO.md` gives "No security
  by obscurity" as the guideline, and that the identifiers which do appear are useless without access.
- Restated the licence question as a decision with its three usual shapes, rather than as an omission.

## [0.5.1] - 2026-09-08

### Fixed

- `actions/checkout` bumped from `v4` to `v5`. GitHub forces `v4` onto Node 24 and warns that it is
  deprecated. **Unverified on GitHub**, because no job can currently run — see below.

### Added

- `TODO.md` records that **CI is blocked account-wide on billing**, measured 2026-09-08. Every run in
  all three repositories fails within 2 to 4 seconds with "The job was not started because recent
  account payments have failed or your spending limit needs to be increased", including runs that
  predate this work. So no pipeline in any of the three repositories is verified on GitHub.
- The consumption behind it is measured and recorded: all three repositories are private, so Actions
  minutes are metered, and `sdwa5-3d` spends them. One push costs about 2 h 15 m for the `phpunit` job
  alone, against 23 minutes locally, and one nightly costs about 548 minutes because the `full` job
  runs 6 h 1 m and is then killed at GitHub's 6-hour ceiling. Three consecutive nightlies were
  cancelled that way between 5 and 7 September.
- This turns going public from a preference into the fix: a public repository gets Actions minutes
  free and unlimited.

## [0.5.0] - 2026-09-08

### Added

- Continuous integration, in [.github/workflows/docs.yml](.github/workflows/docs.yml). This repository
  had no CI at all. Three jobs run: `links` resolves every relative link and every `#anchor` against
  the filesystem on each push, `links-external` fetches external URLs nightly, and `secrets` scans the
  working tree and the full history for credentials.
- [lychee.toml](lychee.toml) configures the link checker. External URLs are checked nightly rather
  than per push, because a rate limit or a briefly unreachable host fails a build for reasons that
  have nothing to do with the commit.
- [.gitleaks.toml](.gitleaks.toml) configures the secret scanner. It extends the upstream rule set
  rather than replacing it, and allowlists the two gitignored sibling repositories, which run the same
  scan in their own CI.
- The link check covers cross-repository links such as `../sdwa5-vps/docs/caddy.md`, which was the
  point of the item it closes. `sdwa5-vps` and `sdwa5-3d` are gitignored sibling directories rather
  than submodules, so CI clones them separately. While they are private that clone needs a
  `SIBLING_REPOS_TOKEN` secret; without it the job stays green and warns that those links were skipped
  rather than checked, instead of reporting them as broken.
- `TODO.md` records the result of the go-public secret scan, the missing `sdwa5-3d` transfer, the
  licence question and the Google Drive duplicates.

### Changed

- The secret scanner is the gitleaks CLI rather than `gitleaks/gitleaks-action`. That action requires
  a licence key for repositories owned by a GitHub Organization, and moving these repositories into an
  `sdwa5` organization is the plan, so the action would stop working at exactly the wrong moment. The
  CLI is MIT and needs no key.

### Fixed

- `CHANGELOG.md` had the entry from commit `eb93397` under `Unreleased` although that commit shipped
  as 0.4.0 and `composer.json` was never bumped past it. Moved into 0.4.0 where it belongs.

## [0.4.0] - 2026-09-08

### Fixed

- `docs/services.md` described the Dolibarr and Vaultwarden accounts as planned. Measured on
  2026-09-08, they are provisioned.

### Added

- `docs/services.md` records two decisions taken on 2026-09-08. Emergency access with a Takeover
  grantee is being set up with a new member, and provisioned Vaultwarden accounts are kept rather than
  deleted, because deleting an account someone was invited to costs more explaining than it saves.
- `docs/services.md` records the Vaultwarden accounts with their organization role.

## [0.3.0] - 2026-07-30

### Added

- New sub-repository [`sdwa5-3d`](sdwa5-3d) — spec-driven parametric 3D models of the speakers and
  stage equipment, for Blender event previews and PA setup planning. Its own docs, TODO and
  changelog live in that repo
- `README.md`: `sdwa5-3d` listed under sub-repositories
- `TODO.md`: delegation to [sdwa5-3d/TODO.md](sdwa5-3d/TODO.md)
- `.gitignore`: `/sdwa5-3d` — nested repos stay separate, same as `/sdwa5-vps`
- `.idea/vcs.xml`: `sdwa5-3d` registered as a VCS root; `.idea/developer-tools.xml` added

### Changed

- `composer.json`: description mentions `sdwa5-3d`

### Fixed

- `CHANGELOG.md`: backfilled the missing `0.2.0`–`0.2.8` entries from their commit messages, and
  corrected `0.1.0`, which listed `README.md`, `CHANGELOG.md` and `docs/` although those arrived in
  `0.2.0`

## [0.2.8] - 2026-07-07

### Removed

- `TODO.md`: TODO format consistency item — obsolete, docs TODO sections all resolved; numbered
  lists kept (resolved items get deleted, not checked off)

## [0.2.7] - 2026-07-07

### Changed

- `TODO.md`: infrastructure diagram item resolved (diagram in `sdwa5-vps/docs/infrastructure.md`)

## [0.2.6] - 2026-07-07

### Added

- `docs/services.md`: Google Workspace/Drive, PayPal, social accounts (Facebook, Instagram, YouTube,
  SoundCloud), GitHub, Minecraft, Ollama sections; Dolibarr/Vaultwarden user info
- `README.md`: explicit docs separation (`docs/` = org-level what/why, `sdwa5-vps/docs/` =
  technical how)

### Changed

- `TODO.md`: services.md TODO resolved, "resolve TODOs" item removed

### Removed

- `docs/services.md`: TODO section
- `docs/google-workspace.md`: `swda5.system@` alias (deleted in Workspace) + typo note

## [0.2.5] - 2026-07-04

### Fixed

- `docs/google-workspace.md`: Shared Drive "SdWa5" is central storage (previously stated no Shared
  Drives in use)

## [0.2.4] - 2026-07-04

### Added

- `docs/google-workspace.md`: nonprofit status, admin, users, group + aliases, drive/backup relation

### Changed

- `TODO.md`: google-workspace.md TODO resolved

### Removed

- `docs/google-workspace.md`: TODO section

## [0.2.3] - 2026-07-04

### Added

- `docs/organization.md`: board (Vorstand), Rechnungsprüfer, PayPal payment info, statutes summary,
  documents section
- `docs/organization.md`: public ZVR register fetch URL

### Changed

- `docs/organization.md`: legal identity extended (Sitz, founding date, registration authority,
  Zustellanschrift)
- `docs/google-workspace.md`, `docs/services.md`: links updated to split shopware docs
- `TODO.md`: organization.md TODO resolved

### Removed

- `docs/organization.md`: TODO section

## [0.2.2] - 2026-07-03

### Added

- `.idea/laravel-idea.xml` for Inertia package configuration

### Changed

- `TODO.md`: readability improved by replacing static paths with relative links
- `.idea/misc.xml`: removed redundant `SshConsoleOptionsProvider` component
- `.idea/sdwa5.iml`: added source directory mappings for custom plugins and test folders

## [0.2.1] - 2026-07-01

### Changed

- `TODO.md`: documentation tasks streamlined and refined. Removed outdated project description and
  added action to resolve TODOs in `docs/`

## [0.2.0] - 2026-07-01

### Added

- `README.md` with project overview and documentation references
- `CHANGELOG.md` adhering to Keep a Changelog format
- `docs/` — organization documentation: [organization.md](docs/organization.md) (legal and official
  organization information), [google-workspace.md](docs/google-workspace.md) (Google Workspace usage
  details), [services.md](docs/services.md) (overview of core services: Dolibarr, Vaultwarden,
  Shopware)
- `composer.json`: project description
- `.idea/git_toolbox_prj.xml` for IntelliJ Git settings

### Changed

- `TODO.md`: outdated entries removed and tasks streamlined

## [0.1.0] - 2026-07-01

### Added

- `.gitignore`
- `composer.json` with project metadata
- `TODO.md` with initial project documentation tasks
- Initial `.idea` project configuration: inspection profiles, module definition, dependency scopes
