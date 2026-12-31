# SdWa5

SdWa5 organization root repository — documentation, org info, and links to
sub-repositories.

SdWa5 (Musikverein Schmeiß die Wand an 5) is a non-profit association. This
repo is the entry point for the organization's documentation; it does not
itself contain a deployable application.

## Documentation

[sdwa5.org/docs](https://sdwa5.org/docs/) shows what is written for everyone, as part of the association's website:
the handbook on live sound, build plans, the sound system, the software manuals and the statutes. It is built from
this repository and its siblings, and one search covers it and the rest of the website.

Documentation is split by audience: [`docs/`](docs/) holds the org-level
documentation (*what* services are used for and *why*), while
[`sdwa5-vps/docs/`](sdwa5-vps/docs/) holds the technical/ops documentation
(*how* they run: Docker, configs, operations).

See [`docs/`](docs/) for:

- [Organization](docs/organization.md) — legal/official info
- [Google Workspace](docs/google-workspace.md) — `sdwa5.org` Workspace usage
- [Services](docs/services.md) — usage overview of all org services
  (Dolibarr, Vaultwarden, Shopware, social accounts, GitHub, ...)
- [Speaker pages](docs/speaker-pages.html) — what every page of the build plans on sdwa5.org has and what it lacks,
  including driver sensitivity references and planned pages, to be opened in a browser
- [Merch print templates](docs/merch.md) — assembling the screen print film and choosing button cut sizes
- [Going public](docs/going-public.md) — what publishing these repositories
  would disclose, and the decisions that are still open
- [Acoustics](docs/acoustics.md) — how much sound common walls, floors and
  finishes reflect, absorb and let through, sand-filled timber wall included
- [Sound reinforcement](docs/sound-reinforcement.md) — a handbook on live sound in twenty
  chapters, from the physics of sound to the design and tuning of a system, drafted chapter by chapter, with an
  appendix of units, abbreviations and symbols, also online at
  [sdwa5.org/docs](https://sdwa5.org/docs/sound-reinforcement/)

## Sub-repositories

- [`sdwa5-vps`](sdwa5-vps) — VPS infrastructure, Docker Compose configs, and
  technical/ops documentation for all self-hosted services
- [`sdwa5-3d`](sdwa5-3d) — 3D models of the speakers and stage equipment,
  generated from specs, for Blender event previews and PA setup planning
- [`sdwa5-dsp`](sdwa5-dsp) — editor, command line and PHP library for the PA's
  t.racks 8x8 DSP over USB or LAN, with gain riders, measurements and Auto EQ,
  formerly trackdsp
- [`sdwa5-banksync`](https://github.com/SdWa5/banksync) — Dolibarr module, a fork of BankSync with
  a PayPal provider, automatic posting and a review queue with Belege
- [`sdwa5-pmtools`](https://github.com/SdWa5/dolibarr-pmtools) — Dolibarr module that adds ticket
  dictionary writes and ticket close, cancel and reopen to the REST API, and ticket and project
  tools to the core MCP server
- [`sdwa5-xdj-rr`](https://github.com/SdWa5/xdj-rr) — checklist for the service test mode of the
  association's Pioneer XDJ-RR, with a panel map to mark faulty controls and a report of the results

## Checks

[`.github/workflows/docs.yml`](.github/workflows/docs.yml) runs on every push.

- **Links.** Every relative link and every `#anchor` in this repository's markdown is resolved
  against the filesystem. External URLs are fetched weekly on Mondays instead of per push, so a
  rate limit never fails a build over an unrelated commit.
- **Secrets.** The working tree and the full history are scanned with
  [gitleaks](https://github.com/gitleaks/gitleaks). The same scanner also runs in the VPS, 3d, DSP and
  XDJ-RR repositories. A public repository publishes every past commit at once.
- **Acoustics.** [`scripts/acoustics/`](scripts/acoustics/) generates [Acoustics](docs/acoustics.md) and its
  graphs. Its tests check the energy balance and the estimate marks, compare curve inputs with the ten table
  frequencies and the additional source inputs, and regenerate the page and the graphs to catch a stale commit.
  Curves use unrounded energy inputs; tests separately verify the tables' rounding and display limits.
  Each curve has a number that leads to its name and its pink noise average below the plot, and identical curves share
  one. Tests check their order, fit and averages; the page's tables and source descriptions identify measurements and
  estimates.
- **Measuring.** [`scripts/measuring/draw.py`](scripts/measuring/draw.py) draws the graphs of
  [Measuring the sound of a cabinet](docs/measuring-sound.md).
- **Docs site.** [`scripts/site/`](scripts/site/) builds [sdwa5.org/docs](https://sdwa5.org/docs/) and the PDF of
  [Sound reinforcement](docs/sound-reinforcement.md). The pages have no header and no menu of their own, because the
  shop puts its own around them. [`catalog.mjs`](scripts/site/catalog.mjs) names the text behind
  each page, its title and its description, so a new page is one entry there. Several pictures that open a text share
  one place, where a click on a small one shows it large. A picture with a twin on a light ground
  beside it, `<name>-light`, shows that one in light mode, also a graph that a text takes from
  `https://sdwa5.org/docs/dsp/`, and `drawings` in the catalogue lets dark mode turn the graphs of a page around. The
  tests run without a browser and check that every page, formula and diagram is there and that every link inside the
  site leads to a page, a file or a heading. They also check that the handbook's appendix lists every abbreviation the
  chapters use and links each to a chapter that contains it.
- **Speaker pages.** `npm run check` in `scripts/site/` compares the marks in
  [`docs/speaker-pages.html`](docs/speaker-pages.html) with the pages of the build plans, most of whose texts lie in
  `sdwa5-3d`. When it fails after a change there, the marks here follow. It does not run before the site goes online.

[`.github/workflows/site.yml`](.github/workflows/site.yml) runs when `docs/` or the renderer changes on `main`, and
once a day for changes in the sibling repositories. `gh workflow run site.yml` starts it at once. It builds the web
pages and the PDF and replaces the branch `web` with them, which the VPS serves at
[sdwa5.org/docs](https://sdwa5.org/docs/) within five minutes ([docs site](sdwa5-vps/docs/docs-site.md)). A daily
run that finds nothing new leaves the branch as it is.

The CI installer regression tests and the link and secret checks run locally against the same configuration:

```sh
python3 -B -m unittest discover -s .github/tests -v
lychee --offline --include-fragments --config lychee.toml './*.md' './docs/**/*.md'
gitleaks dir . --redact --config .gitleaks.toml
gitleaks git . --redact --config .gitleaks.toml
```

The acoustics page is edited in `scripts/acoustics/acoustics.template.md` and `data.py`, never in `docs/`.
Regenerating it and testing the result needs the graph libraries from the hash-pinned `requirements.txt`.
On Debian, `python3 -m venv` needs the `python3-venv` package.

```sh
python3 -m venv ~/.venvs/sdwa5-acoustics
~/.venvs/sdwa5-acoustics/bin/pip install --require-hashes --no-deps -r scripts/acoustics/requirements.txt
~/.venvs/sdwa5-acoustics/bin/python -B scripts/acoustics/split.py
ACOUSTICS_REQUIRE_GRAPHS=1 ~/.venvs/sdwa5-acoustics/bin/python -B -m unittest discover -s scripts/acoustics/tests -v
```

Without the libraries the table tests still run and the graph tests are skipped, while
`ACOUSTICS_REQUIRE_GRAPHS=1` turns that skip into a failure, as in CI. The PNGs are compared byte for byte.
That comparison has been confirmed on Python 3.12, the version CI uses, and on 3.13.

The docs site is built locally with Node 22.12 or later and ImageMagick. The first command clones the siblings that
are missing. `CHROME` names a Chromium binary, and without it `npx playwright-core install chromium` downloads one.
A build fails when a diagram does not render, when a link leads nowhere and when sdwa5.org does not answer, because
the search index also takes the public pages of the shop.

```sh
bash .github/scripts/clone-siblings.sh
cd scripts/site
npm ci --ignore-scripts
npm test
CHROME=/path/to/chrome npm run site -- /tmp/docs-site
CHROME=/path/to/chrome npm run build -- /tmp/docs-site/sound-reinforcement/sdwa5-sound-reinforcement.pdf
```

The link check covers links into the sub-repositories, such as
[`../sdwa5-vps/docs/caddy.md`](sdwa5-vps/docs/caddy.md). Those are separate repositories that only
sit in subdirectories here and are gitignored, so CI clones them anonymously with
[`clone-siblings.sh`](.github/scripts/clone-siblings.sh), three for the links and all six for the site.
A failed clone fails the job rather than excluding that repository. Locally they are already
present and the check just works.

GitHub Actions reads repository contents only and does not persist checkout credentials. The one exception is the
job that writes the branch `web`, and it runs none of the npm packages. Action references use upstream commit
SHAs. The lychee and gitleaks release archives must match committed
SHA-256 values before extraction or installation. Updating a tool means reviewing its release and
updating its version and checksum together. The installer tests cover valid archives, corruption,
failed downloads and preservation of an existing installation after a failed verification.

## Contact

info@sdwa5.org

## Licence

Two licences, because this repository is part tooling and part writing.

- **MIT** ([LICENSE](LICENSE)) for the code and configuration: `.github/`, `.idea/`, `scripts/`, `lychee.toml`, `.gitleaks.toml` and `composer.json`, except for the two acoustics files below.
- **CC BY-SA 4.0** ([LICENSE-docs](LICENSE-docs)) for the prose and data: `docs/`, `README.md`, `CHANGELOG.md` and `TODO.md`, and the acoustics data and page text in `scripts/acoustics/data.py` and `scripts/acoustics/acoustics.template.md`.

Attribute as "Musikverein Schmeiß die Wand an 5 (SdWa5)" with a link to the repository. Share-alike applies to the prose, so a
derivative of the documentation stays under the same licence. The code carries no such condition.
