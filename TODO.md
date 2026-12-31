Items marked `(internal)` are tracked outside this repository.

1. improve docs [docs](docs)
    1. keep docs split by topic — one service/topic per file (like docs/shopware/); split future files if they grow too
       big
2. [sdwa5-vps/TODO.md](sdwa5-vps/TODO.md)
3. [sdwa5-3d/TODO.md](sdwa5-3d/TODO.md)
4. Cleanup and refresh Google Drive together with this repo and all sub repos
    1. the account's My Drive root holds **four files all named `AmpLimiterCalc.csv`**, re-measured 2026-09-08 with
       three distinct sizes, 7700, 7718 and 7432 bytes with the last appearing twice at the same timestamp. So they
       are **hand-kept versions rather than redundant copies**, and only one pair is a true duplicate. Reconciling
       them is a reading job rather than a delete. `Audio Routing.xlsx` sits there too rather than in the shared
       drive, which is why the `SdWa5:` rclone remote cannot see it without a `--drive-team-drive ""` override.
       Deleting or renaming anything needs a write scope, since that remote is `scope = drive.readonly`. See `SIG-1`
       in [sdwa5-3d/TODO.md](sdwa5-3d/TODO.md)
    2. (internal)
5. Mapping engine inspired by Mapshroom and Resolume, possibly as a new sibling repository
    1. Resolume's UI does not suit us, and Mapshroom is only a simple vibe so far. The goal is a powerful engine of
       our own that covers most of Resolume's features. Decide first between a new UI on top of Resolume and a
       rebuild in the spirit of Mapshroom that grows those features.
    2. The first USP is a video feedback loop that gives at least what Mapshroom offers. A camera makes a simple 3D
       scan of the whole venue. The camera is then mounted onto the projector, and the software picks fixed
       reference points, using the projector's own light as a helper. While the mapping runs, the camera feed stays
       on as the correction source.
    3. The second USP is a doubled perspective correction for real 3D immersion. The first pass uses the video
       feedback to put the pregenerated or live generated scenes as exactly as possible onto their faces, for
       example deco panels or the white top speakers of our friends. The second pass corrects the rendering
       perspective of the 3D content so it looks true from the crowd's point of view.
    4. The engine has to be as hardware efficient as possible and is at the same time a webserver, so a browser or a
       phone can control it.
    5. The stack is still open, because a real-time GPU video pipeline lies outside the PHP default. Check whether
       the browser control can reuse the approach of the `sdwa5-dsp` browser editor.
6. Pass the Statutenänderung drafted in [docs/statuten-entwurf.md](docs/statuten-entwurf.md)
    1. Invite to the Generalversammlung at least one week ahead, in writing and digitally, with the full draft on
       the agenda (§ 8 Abs. 3 and 5). The filed statutes still apply to this GV and have no VirtGesG clause, so
       it has to meet in person; the online rules of § 16 apply only from the following GV. An informal pre-check
       of the draft by the BH Braunau before the invitation would be a proposal. After the two-thirds resolution,
       notify the BH Braunau, at roughly 21 € plus 6 € per page, and report the new § 2, § 3 and § 15 to the
       Finanzamt within one month (§ 41 Abs. 3 BAO). The latest sensible date is the Generalversammlung that
       re-elects the Vorstand before the current Funktionsperiode ends on 2027-10-26.
    2. Deferred: elect at least one Rechnungsprüfer outside the Vorstand. Both auditors hold Vorstand roles today,
       which § 13 Abs. 1 and § 5 Abs. 5 VerG rule out, and the Verein accepts it for now because of its size.
    3. Found a German sister e.V. once there are enough members in Germany. § 4 Abs. 1 VerG requires an Austrian
       Sitz, so it cannot be a Zweigverein; the draft's § 1 Abs. 3 allows cooperation and membership instead.
    4. Check whether a liability insurance is worth it. Under § 24 Abs. 7 VerG it covers the indemnity an unpaid
       Vorstand member can claim from the Verein for damages owed to third parties.
    5. (internal)
    6. Once the amendment is registered, replace [docs/statuten.md](docs/statuten.md) with the new text and delete
       the draft. Move the competent authority in [docs/organization.md](docs/organization.md) to the
       BH Salzburg-Umgebung and update its key points, and change the AGB place of jurisdiction and the Sitz in the
       shop's Impressum to Hof bei Salzburg
       ([sdwa5-vps/docs/shopware/shop-config.md](sdwa5-vps/docs/shopware/shop-config.md)).
7. Automate building PDFs from the docs, starting with [docs/statuten.md](docs/statuten.md) and
   [docs/statuten-entwurf.md](docs/statuten-entwurf.md), which are made by hand so far
    1. The draft PDF is the attachment for the GV invitation, and after the vote the PDF of the passed text is what
       goes to the BH, which charges per page. That PDF therefore needs the German statute text only, without the
       English header with the change table.
    2. Proposal: a job in [.github/workflows/docs.yml](.github/workflows/docs.yml) that renders the PDFs with pandoc
       and uploads them as workflow artifacts, plus a small script under `scripts/` for the same build locally.
       pandoc is installed on the workstation. Check first how the hand-made PDFs were produced, so the automated
       output matches them.
8. Turn the [acoustics page](docs/acoustics.md) into an interactive application and publish it on the
   sdwa5.org Shopware instance.
    1. Investigate synchronizing Shopware content with `sdwa5-vps` or a new sibling repository, so it can be
       versioned and maintained alongside the other website sources.
9. (internal)
10. Dolibarr UI, a general ERP/CRM frontend, proposed as a new sibling repository
    1. Conceptualize, define and implement a general frontend for an ERP/CRM. This project covers function only, so
       the theme design stays open for now.
    2. The UI is configurable. Possibly ship both a fully configurable version and preconfigured, non-configurable
       versions.
    3. Step one is done completely, or as far as possible, independently of the original Dolibarr frontend.
    4. Step two connects the UI to Dolibarr via REST, building on the Dolibarr module that extends the REST
       endpoints, which is already in development.
11. Sound reinforcement, pass 2, for [docs/sound-reinforcement.md](docs/sound-reinforcement.md)
    1. **High priority: give the draft its figures, before anybody reads it.** Requested by the owner on 2026-12-30.
       The 20 chapters have ca. 57,000 words and one picture, the one in chapter 16.
        1. List per chapter where a figure is missing, and whether it exists already. There are four plots on the
           [acoustics page](docs/acoustics.md), the set-up and the impedance curve in `docs/assets/measuring/`, 76
           drawings of enclosures and crossovers in `docs/enclosures/` of `sdwa5-3d`, and 34 measured graphs in
           `docs/speakers/` and 11 routing drawings in `docs/routing/` of `sdwa5-dsp`.
        2. Use an existing one from where it lies, never as a copy, and generate the missing ones in the style of
           [scripts/acoustics/plots.py](scripts/acoustics/plots.py).
        3. Compare the draft with what the projects know about measuring, and close the gaps in both directions:
           [Measuring the sound of a cabinet](docs/measuring-sound.md), `docs/measurements.md`, `docs/method.md` and
           the logic of `sdwa5-dsp:measure` in `sdwa5-dsp`, and `docs/measuring.md` and the simulations in `sdwa5-3d`.
        4. **First priority alongside the figures.** Align chapter 16 and the measurement guide with the
           [professional analyzer baseline](https://github.com/SdWa5/dsp/blob/main/docs/automation.md#professional-baseline).
           Show a worked example for absolute sensitivity, delay tracking, fractional delay, frequency-dependent
           windows, impulse and energy-time curves, coherence thresholds and stored trace overlays.
    2. Then read the whole pass-1 draft and note per chapter what is wrong, missing, too long or unclear.
       The steps below start after that, with the notes folded in.
    3. Per chapter, check every item of its *To verify in pass 2* list against the primary source, correct the
       text where needed, and remove the chapter's draft banner.
    4. Build an EPUB edition. The PDF is built by
       [scripts/site/](scripts/site/).
    5. Write a formula collection (Formelsammlung), a version of the whole book that is as short as possible,
       with the most important formulas, rules of thumb and tables on a few pages and a link to the chapter that
       explains each.
    6. Write questions with answers for each chapter and an ear training, like the courses of
       [STM-D](https://stm-d.com). Requested on 2026-12-24 for some later point, see WEB-1 in the
       [TODO of sdwa5-3d](https://github.com/SdWa5/3d/blob/main/TODO.md).
12. Shared CI building blocks for the SdWa5 repositories (proposal)
    1. Measured on 2026-11-15, `.github/scripts/install-ci-tool.sh` is a byte-identical copy in this repository,
       sdwa5-vps, sdwa5-3d, sdwa5-dsp and sdwa5-xdj-rr, and all five run the same gitleaks job pinned to 8.30.1
       with a `.gitleaks.toml` each. sdwa5-3d, sdwa5-dsp and sdwa5-xdj-rr also carry the same
       `.github/tests/test_ci_tools.py`. The copies already drift, because sdwa5-3d pins `actions/checkout` v5
       while sdwa5-dsp and sdwa5-xdj-rr pin v4.
    2. Proposal: one reusable workflow (`on: workflow_call`) for the secret scan and the checksum-verified tool
       download, in a repository such as `SdWa5/.github`, which every repository calls at a pinned ref. A gitleaks
       or action upgrade is then one change instead of five. The PHP and JS jobs stay in each repository, because
       their commands differ.
13. Check Google Workspace's data processing terms and data location for `sdwa5.org` (proposal)
    1. Requested on 2026-11-30. [docs/google-workspace.md](docs/google-workspace.md) records only the Nonprofits
       approval, nothing about the processing contract or where the data lives.
    2. In the Admin console under Account, Legal and compliance, check that the Cloud Data Processing Addendum is
       accepted and the data protection contact is filled in, which the Verein needs as controller under the GDPR.
    3. Check which data region the Nonprofits edition allows. Data regions may need a paid edition, so record what
       is possible, and how transfers outside the EU are covered (standard contractual clauses or the EU-US Data
       Privacy Framework).
    4. Write the result into [docs/google-workspace.md](docs/google-workspace.md), and check that the Datenschutz
       page names Google as processor.
14. (internal)
15. (internal)
16. Put the PDFs that [docs/merch.md](docs/merch.md) names next to it, so they can be downloaded (proposal)
17. Docs site on sdwa5.org, requested by the owner on 2026-12-25. The layout comes from [scripts/site/](scripts/site/),
    the text of the build plan pages from `published/` and `standalone/` in sdwa5-3d
    4. Later: add simulated patterns of radiation and pressure to the types (2026-12-26). Every type is a data file in
       [`tools/enclosures/types/`](https://github.com/SdWa5/3d/tree/main/tools/enclosures/types) that a simulation can
       read. The tools and the inputs are in "Simulation baseline" of the
       [TODO of sdwa5-dsp](https://github.com/SdWa5/dsp/blob/main/TODO.md#simulation-baseline)
    5. (proposal) Lead a reader of the German pages to the German pages of the shop. A link of a text to
       <https://sdwa5.org/Hardware/> opens the English one from there, too. Not every page has the same address in both
       languages, such as the one on membership, so the shop has to know the pairs (`DocsController` in SdWa5/vps,
       2026-12-26)
    6. **High priority.** Extend [Speaker enclosure types](https://sdwa5.org/docs/build-plans/enclosure-types/)
       from bass loading to full-range loudspeakers and systems. Keep the existing bass comparisons together.
       Use separate diagrams and examples for these independent choices.
       - Compare point sources, columns, line arrays and clusters by coverage, distance and frequency. Link chapter 14.
       - Show coaxial and spaced drivers, with their acoustic centres and off-axis response through the crossover.
       - Compare one-way, two-way and three-way designs. Draw the signal paths, passive and active splits, and
         summed response. Use the Eighteen Sound kit, the self-built top and the RS660 to distinguish driver count
         from way count.
       - Cut open a direct radiator and a compression driver. Label the diaphragm, phase plug, throat, horn and
         waveguide. Connect sensitivity and directivity to the stated test conditions.
       - Link each diagram to a cabinet page and distinguish measured, calculated and illustrative curves.
    7. (proposal) Add isobaric and cardioid boxes to
       [Speaker enclosure types](https://sdwa5.org/docs/build-plans/enclosure-types/). On YouTube the ten most seen
       videos named after each have 0.9 and 0.6 million views (counted on 2026-12-27)
    8. (proposal) Show on the [page of the SKRAM](https://sdwa5.org/docs/build-plans/skram/) how loud one gets with four,
       three, two and one open vents, calculated like the level of the types on
       [Speaker enclosure types](https://sdwa5.org/docs/build-plans/enclosure-types/). The graph shows no sizes, because
       the plan is Josh Ricci's (2026-12-28)
    9. Later: show what a single change does to a box, in two topics (asked for by the owner, 2026-12-28)
       - **Horn foldings:** cuts of a folded horn, a folded horn hybrid and a tapped horn that are folded zero, one, two,
         three times and more, with the graph of each. Maybe also Paraflex, W-bin and bandpass. The two lines of a
         Paraflex and the two horns of a W-bin fold like a horn. A bandpass has no horn, so its row would show ports that
         are folded more or less often. In a box of the same depth every fold makes the way longer, and
         [`response.py`](https://github.com/SdWa5/3d/blob/main/tools/enclosures/response.py) calculates what that does to
         the low notes. What the bends do to the higher notes it does not know
       - **Extreme examples** beside them (asked for by the owner, 2026-12-30): some models of the Paraflex, Josh Ricci's
         horns [Othorn](https://www.diyaudio.com/community/threads/the-othorn-tapped-horn.193418/latest) and
         [Gjallerhorn](https://www.diyaudio.com/community/threads/gjallerhorn.189784/post-2590708), and the round ones of
         InLowSound, the [spiral](https://inlowsound.weebly.com/spiral-bass-horn.html) and the
         [crescent](https://inlowsound.weebly.com/diy-60-hz-crescent-horn.html). A cut of somebody's plan needs their yes
       - **Closed ports:** how deep and how loud a box plays with more or fewer of its ports closed. The page on the types
         has the range for three quarters closed, the [page of the SKRAM](https://sdwa5.org/docs/build-plans/skram/)
         has a measurement, and item 17.8 would add its calculation
       - (proposal) **Folds in the speaker designer**
         ([WEB-25](https://github.com/SdWa5/3d/blob/main/TODO.md)): a fader for their number, an idea of the owner
         (2026-12-30), only written down for now and maybe reviewed later. The calculation does not know bends, so such
         a fader would move no curve by itself. The fader for the length of the horn could name the folds that this
         length needs in the depth of the box
       - (decision) The place: pages of their own, sections on
         [Speaker enclosure types](https://sdwa5.org/docs/build-plans/enclosure-types/), or both with links between them
    10. Later: add a section about the step sequencer and synthesizer behind the speaker beside the website's logo,
        online since 2026-12-29 (asked for by the owner, 2026-12-28). It can explain how one falling tone becomes a
        kick, what every control does to it, and which patterns are typical of free tekno. How it works is under
        [The kicking 5](https://github.com/SdWa5/vps/blob/main/docs/shopware/theme.md#the-kicking-5) in sdwa5-vps
    11. Later: join drawing and list on the page about [XDJ-RR modding](https://sdwa5.org/docs/software/xdj-rr/mods/)
        (asked for by the owner, 2026-12-28). Whoever points at one of the nine places in the drawing sees its rows
        under "What you get" highlighted, and the other way round. The drawing is an `<img>` today, and nothing in one
        reacts to the pointer. So the build has to print the SVG into the page and mark the rows with their number, and
        `:has()` in `site.css` joins both without a script. A touch screen has no pointer, so each number also becomes a
        link to its other part. The drawing comes from
        [`unit.svg.twig`](https://github.com/SdWa5/xdj-rr/blob/main/templates/docs/unit.svg.twig)
    12. (proposal) Name the net volume and the tuning on the page of every speaker, as
        [Speaker enclosure types](https://sdwa5.org/docs/build-plans/enclosure-types/#how-the-levels-are-calculated)
        does for every type. So far only the page of the RS660 names the volume of a chamber, and only the one of the
        SKRAM a tuning. The data of the cuts in
        [`tools/enclosures/cabinets/`](https://github.com/SdWa5/3d/tree/main/tools/enclosures/cabinets) give the air.
        The volumes of the SKRAM stay out, because the plan is Josh Ricci's (2026-12-29). The compression of a horn can
        stand beside them (asked for by the owner, 2026-12-30): at every place of the gap in front of the cone the
        area of the cone whose air already has to pass there, divided by the opening to the wall opposite, and the highest
        value counts. The Flexy with the 18NLW9601 has 3.2 : 1 at rest and 3.8 : 1 with the cone 14 mm out, from its
        plan, with the driver mounted from the horn and the frame of the lid. Then measure the gap of a real
        one. (decision) Whether the ratio of the SKRAM may be shown, because it
        comes from the same plan
    13. Later: show cabinets from the [plans of others](https://sdwa5.org/docs/build-plans/more-plans/) among our build
        plans and in Speaker Simulator 5, each as a 3D model of its own (asked for by the owner, 2026-12-30). First
        choose a few cabinets and ask their designers, because the terms differ. Hornplans forbids commercial use without
        permission. FreeSpeakerPlans allows copies of most of its material, and leaves it to the reader to find out whose
        plan is restricted. A model is a spec and a mesh in [SdWa5/3d](https://github.com/SdWa5/3d).
        Maybe the Othorn, the Gjallerhorn and the
        [Skhorn](https://www.diyaudio.com/community/goto/post?id=4974775) first (owner, 2026-12-30). All three are
        Josh Ricci's, like the SKRAM, so one question to him covers them
        ([SPEC-19](https://github.com/SdWa5/3d/blob/main/TODO.md)). (proposal) Until he answers, a page can hold words,
        the type of box and links, and no plan, cut or model
    14. (proposal) Fill what the pages of the seven speakers lack (looked at on 2026-12-30). Add a photo of each real
        cabinet, its weight and a link to [Speaker Simulator 5](https://3d.sdwa5.org/). The pages of
        the Achenbach 18 and the Eighteen Sound 2-way lack our filters. The pages of the Fighter horn and the Eighteen
        Sound 2-way lack a cut list, and the one of the Fighter horn names no driver that fits. The data sheet that the
        page of the RS660 links gives its weight, power, impedance and range. A weight goes in with its source, because
        three are only estimated ([SPEC-5](https://github.com/SdWa5/3d/blob/main/TODO.md)). The whole list is
        [`docs/speaker-pages.html`](docs/speaker-pages.html)
    15. **High priority.** Translate the pages of the build plans. Under `/de/` their menu and search are German, and their text
        is English (2026-12-30)
    16. Later: a page about RMS, nominal, program and peak power, how each of them is calculated, with visualizations (asked
        for by the owner, 2026-12-31). The handbook has the parts in chapters
        [3](docs/sound-reinforcement/03-decibels-levels-loudness.md#rms-peak-and-crest-factor),
        [8](docs/sound-reinforcement/08-specifications.md) and
        [14](docs/sound-reinforcement/14-loudspeakers.md#reading-a-loudspeaker-data-sheet), but nothing explains the four
        side by side. The driver tables of the [build plans](https://sdwa5.org/docs/build-plans/) can link the page.
        - (proposal) The way from voltage and impedance to watts, and from the crest factor of the test signal to the peak.
          Which figure follows from a test and which one is only a multiple of another, such as program power as twice the
          nominal one, checked against AES2-2012 and IEC 60268-5
        - (proposal) Figures: a sine, a noise with 6 dB crest factor and music over time with their RMS and peak lines, the
          power of each over the same time, and the four ratings of one driver on one scale in watts and decibels
        - (proposal) A worked example with the drivers of our
          [2×12″ top](https://sdwa5.org/docs/build-plans/self-built-top-2x12/), whose maker calls the program rating RMS,
          and what that means for the choice of an amplifier and its limiter
    17. Keep the handbook and the other pages up to date in both directions (asked for by the owner, 2026-12-31). Counted that
        day, the chapters hold 45 links to our other documents, and only four of those documents link back, with 10 links.
        None of the five pages in `published/` of [SdWa5/3d](https://github.com/SdWa5/3d) does.
        - (proposal) Every fact has one home, and the other side links it. The handbook explains the theory, such as crest
          factor or sensitivity, and the pages hold our own figures and what they mean for our system. A text copied to
          both sides would have to be corrected twice
        - (proposal) Link the build plans, the [enclosure types](https://sdwa5.org/docs/build-plans/enclosure-types/) and the
          measurement pages to the section of the handbook that explains a term, where the term comes up first
        - (proposal) The build of the site knows every link, so it can write "Used on these pages" at the end of each chapter
          by itself. A link is then written once and works in both directions
        - (proposal) A step in CI that names the linked pages of a changed section, as a hint and not as a failure
