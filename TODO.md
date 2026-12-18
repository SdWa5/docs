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
    2. (proposal) **back up the Shared Drive "SdWa5"** (ca. 1 Stunde). Its `Dokumente`, `Hardware` and `Medien`
       hold 887 files with 9.42 GiB (measured 2026-11-16), and no repository documents a backup of them. restic on
       sdwa5-vps saves only the server into "SdWa5 Backup". A read-only service account as in the `offsite-backup`
       mirror of "Ripper privat" in bestcodename/ai could sync the drive either on sdwa5-vps into its restic paths
       or on both workstations into their own backups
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
       the agenda (§ 8 Abs. 3 and 5). The filed statutes still apply to this GV and have no VirtGesG clause, so it
       has to meet in person; the online rules of § 16 apply only from the following GV. An informal pre-check of the draft by the BH Braunau before the invitation
       would be a proposal. After the two-thirds resolution, notify the BH Braunau, at roughly 21 € plus 6 € per
       page. The latest sensible date is the Generalversammlung that re-elects the Vorstand before the current
       Funktionsperiode ends on 2027-10-26.
    2. Deferred: elect at least one Rechnungsprüfer outside the Vorstand. Both auditors hold Vorstand roles today,
       which § 13 Abs. 1 and § 5 Abs. 5 VerG rule out, and the Verein accepts it for now because of its size.
    3. Found a German sister e.V. once there are enough members in Germany. § 4 Abs. 1 VerG requires an Austrian
       Sitz, so it cannot be a Zweigverein; the draft's § 1 Abs. 3 allows cooperation and membership instead.
    4. Check whether a liability insurance is worth it. Under § 24 Abs. 7 VerG it covers the indemnity an unpaid
       Vorstand member can claim from the Verein for damages owed to third parties.
    5. Check whether the notification of the new Zustellanschrift under § 14 Abs. 3 VerG was filed, and whether the
       Impressum, Datenschutz and AGB pages, Dolibarr, Google Workspace, PayPal and the domain registrant carry the
       new address. The repository has no record of the filing, the four weeks from 2026-09-14 ended on
       2026-10-12, and the 0.10.0 changelog listed all those places as still showing the old address.
    6. Once the amendment is registered, replace [docs/statuten.md](docs/statuten.md) with the new text and delete
       the draft. Move the competent authority in [docs/organization.md](docs/organization.md) to the
       BH Salzburg-Umgebung and update its key points, and change the AGB place of jurisdiction to Hof bei Salzburg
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
9. **Mark AI-agent OAuth clients agentic by 11.11.2026** (GCP `sdwa5-automation`, `pro-icon-447800-e5`).
   Else Workspace MCP rejects them; fixed per client from 12.11. (ca. 10 Minuten)
10. Dolibarr UI, a general ERP/CRM frontend, proposed as a new sibling repository
    1. Conceptualize, define and implement a general frontend for an ERP/CRM. This project covers function only, so
       the theme design stays open for now.
    2. The UI is configurable. Possibly ship both a fully configurable version and preconfigured, non-configurable
       versions.
    3. Step one is done completely, or as far as possible, independently of the original Dolibarr frontend.
    4. Step two connects the UI to Dolibarr via REST, building on the Dolibarr module that extends the REST
       endpoints, which is already in development.
11. Sound reinforcement, pass 2, for [docs/sound-reinforcement.md](docs/sound-reinforcement.md)
    1. Read the whole pass-1 draft first and note per chapter what is wrong, missing, too long or unclear.
       The steps below start after that, with the notes folded in.
    2. Per chapter, check every item of its *To verify in pass 2* list against the primary source, correct the
       text where needed, and remove the chapter's draft banner.
    3. Add generated figures where the numbers carry the argument, in the style of
       [scripts/acoustics/plots.py](scripts/acoustics/plots.py).
    4. Build an EPUB edition. The PDF is built by
       [scripts/sound-reinforcement/](scripts/sound-reinforcement/).
    5. Write a formula collection (Formelsammlung), a version of the whole book that is as short as possible,
       with the most important formulas, rules of thumb and tables on a few pages and a link to the chapter that
       explains each.
12. Shared CI building blocks for the SdWa5 repositories (proposal)
    1. Measured on 2026-11-15, `.github/scripts/install-ci-tool.sh` is a byte-identical copy in this repository,
       sdwa5-vps, sdwa5-3d, sdwa5-dsp and sdwa5-xdj-rr, and all five run the same gitleaks job pinned to 8.30.1
       with a `.gitleaks.toml` each. sdwa5-3d, sdwa5-dsp and sdwa5-xdj-rr also carry the same
       `.github/tests/test_ci_tools.py`. The copies already drift, because sdwa5-3d pins `actions/checkout` v5
       while sdwa5-dsp and sdwa5-xdj-rr pin v4.
    2. Proposal: one reusable workflow (`on: workflow_call`) for the secret scan and the checksum-verified tool
       download, in a repository such as `SdWa5/.github`, which every repository calls at a pinned ref. A gitleaks
       or action upgrade is then one change instead of five. The PHP and JS jobs stay in each repository, because
       their commands differ. (ca. 25 Minuten)
13. Check Google Workspace's data processing terms and data location for `sdwa5.org` (proposal)
    1. Requested on 2026-11-30. [docs/google-workspace.md](docs/google-workspace.md) records only the Nonprofits
       approval, nothing about the processing contract or where the data lives.
    2. In the Admin console under Account, Legal and compliance, check that the Cloud Data Processing Addendum is
       accepted and the data protection contact is filled in, which the Verein needs as controller under the GDPR.
    3. Check which data region the Nonprofits edition allows. Data regions may need a paid edition, so record what
       is possible, and how transfers outside the EU are covered (standard contractual clauses or the EU-US Data
       Privacy Framework).
    4. Write the result into [docs/google-workspace.md](docs/google-workspace.md), and check that the Datenschutz
       page names Google as processor. (ca. 25 Minuten)
14. **Book the event purchases of 2026-12-01 in Dolibarr** (priority high, once Amazon offers the invoices on
    delivery, the last by 2026-12-09). The Dolibarr tickets hold the purchase list. The owner ordered three Amazon
    orders on 2026-12-01 and paid them from his own bank account. The first holds 4 Kensington K62316WW and 5 PChero
    polarity reversal cables for TS2610-0036 and TS2610-0041, 209,28 EUR. The second holds 6 1a-TopStore Euro crates
    (1 EB-622, 3 EB-632, 2 EB-642) for TS2610-0029, 206,68 EUR, which is 38,98 EUR above the German list price and
    probably shipping to Austria. Both go to Egitlweg 6. The third holds 5 HOUHUI 12 V 3 A power supplies for
    TS2610-0041, 39,95 EUR, sent to Munich because the seller does not ship to Austria, and the owner brings them
    before the event.
    1. Download the three invoices.
    2. Book one supplier invoice per seller, paid from the owner's member account in Dolibarr (bank account 1) as an
       advance, as "Transfers to the books' own accounts" in `sdwa5-banksync/docs/paypal.md` describes it.
       (ca. 20 Minuten)
15. (proposal) **Update TS2610-0028 for the metraTec DwarfG2-XR v2** (ca. 15 Minuten). Found on 2026-12-01 while
    pricing the build for a member's order, see `2026-12-sdwa5-driver-rfid-reader.md` in the private purchases notes.
    The module has a U.FL connector, so the planned Delock 88580 (MMCX) does not fit and BerryBase D88419 (SMA female
    bulkhead to MHF I, 200 mm) replaces it. It is an SMD module, so the module side needs soldered wires or a carrier
    board instead of Dupont jumpers. 5 V at max. 750 mA and the 3V3 UART match the Mean Well supply and the FT232.
    The ticket text still names the Chafon parts and ca. 349 EUR; measured with shipping to AT it is ca. 462 EUR.
16. (proposal) **Contributors work in the SdWa5 repositories themselves, not in forks** (ca. 15 Minuten, after the
    event of 2026-12-19). Owner's goal of 2026-12-18: everything lives in the SdWa5 repositories. Until then the first
    outside contributor (`andiberni3-afk`) works through forks and pull requests. Measured on 2026-12-18: `dsp`, `3d`
    and `docs` are public, `main` is unprotected in all three, and the owner is the only member of the organisation.
    Then: Write role for contributors on the repositories they work on, and a ruleset on `main` that requires a pull
    request, with the organisation admins allowed to bypass it, so the merges of the owner's agent sessions keep
    going straight to `main`. Check that with one test push to each repository before the first contributor
    branch lands.
