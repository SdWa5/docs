# SdWa5 — Services usage

Org-level usage overview for the SdWa5 organization's services. This covers
*what* each service is used for and *why* — technical/operational detail
(Docker setup, credentials, infrastructure) lives in
[`sdwa5-vps/docs/`](../sdwa5-vps/docs/).

## Dolibarr (ERP / accounting)

Dolibarr is the organization's ERP, used primarily for accounting given the
Kleinunternehmer status (§6 Abs. 1 Z 27 UStG — no VAT on invoices). Instance:
https://erp.sdwa5.org

**It also holds the organization's operational backlog**, since 2026-09-15.
The repositories' `TODO.md` files stay technical, and anything that is a
purchase, a deadline, an event settlement or a piece of Verein administration
belongs here instead. Since 2026-10-15 the backlog is a set of tickets linked to
their projects, because a ticket's severity is shown as its priority and a
task's priority is not shown anywhere. It is written in from a gitignored JSON
spec by `tools/dolibarr/sync-pm.sh`, which creates, updates, renames, closes
and reopens tickets but never deletes. Closing and the ticket dictionaries go
through the module [SdWa5/dolibarr-pmtools](https://github.com/SdWa5/dolibarr-pmtools),
which also gives the ERP's MCP server its ticket and project tools. See
[`sdwa5-vps/docs/dolibarr.md`](../sdwa5-vps/docs/dolibarr.md#projects-tasks-and-tickets).

Technical/ops detail: [`sdwa5-vps/docs/dolibarr.md`](../sdwa5-vps/docs/dolibarr.md)

## Vaultwarden (password manager)

Self-hosted Bitwarden-compatible password manager for org credentials.
Instance: https://vault.sdwa5.org

Some accounts are on PBKDF2 rather than Argon2id, and only an account holder can change their own KDF,
so that is a message to them rather than an action here. Emergency access is being set up. Both are
tracked in [`sdwa5-vps/TODO.md`](../sdwa5-vps/TODO.md).

**The account table and the recovery posture came out on 2026-09-15**, decided with the rest of that
day's audit. The thinning of 2026-09-12 had taken the per-account figures out and left the conclusions
standing, and a reachable host read next to a named owner, a count of weaker accounts and a stated
single point of failure is a targeting statement whatever the figures say. What is left is the part
somebody has to act on.

**Which accounts are in use is not written down either**, for Dolibarr and Vaultwarden alike, decided
2026-10-12. A login nobody uses is one where a stranger's sign-in goes unnoticed, so naming the
unused ones names the quiet way in.

**Accounts that are not in use are disabled until they are needed**, decided 2026-10-12. A disabled
login cannot sign in and, in Dolibarr, its API key answers 401 as well. Enabling it again is one click
for an administrator.

Technical/ops detail: [`sdwa5-vps/docs/vaultwarden.md`](../sdwa5-vps/docs/vaultwarden.md)

## Paperless-ngx (document archive)

The Verein's document archive, live since 2026-10-16. Instance: https://paper.sdwa5.org

Documents arrive by web upload or through a Paperless mobile app, and the uploader becomes the owner.
Every document is shared with the board's group as soon as it is added, under the Verein's policy of
maximum transparency, so the board sees the whole archive. Private papers therefore do not belong in
this instance. Every account uses TOTP, and the logins live in Vaultwarden.

The archive is kept handoverable. When the board changes, `document_exporter` writes it out in one
piece.

Technical/ops detail: [`sdwa5-vps/docs/paperless.md`](../sdwa5-vps/docs/paperless.md)

## Jami (messenger)

Jami is a peer-to-peer messenger with group chats and calls, in use since 2026-11-07. It needs no
phone number, no email address and no server, so nobody has to host anything to take part. Install
the app from https://jami.net/download, create an account and keep its backup, as the
[user guide](https://docs.jami.net/en_US/user/index.html) describes. Contacts are added by username
or Jami ID, which members exchange directly rather than here, and a group is joined by accepting an
invitation.

The VPS runs one always-on Jami peer, which is a linked device of the administrator's own account, so
messages and groups keep syncing while that person's phone and laptop are off. An account on that
peer is possible for people the administrator knows well, on request, but in general everyone runs
their own Jami. Anyone may also run their own always-on Jami Web and still reach everyone, because all
peers share the same public network.

Technical/ops detail: [`sdwa5-vps/docs/jami.md`](../sdwa5-vps/docs/jami.md)

## Docs site

What the association writes down for everyone, shown as part of the website, with one search over both. Instance:
https://sdwa5.org/docs/

| Part | Shows | Written in |
|---|---|---|
| Learn | [Sound reinforcement](sound-reinforcement.md) as web pages and one PDF, [Acoustics](acoustics.md) | this repository |
| Build plans | speaker cabinets with plans, cut lists, CAD files and 3D models | [3d](https://github.com/SdWa5/3d) |
| Our sound system | how the sound system is set, wired and measured | [dsp](https://github.com/SdWa5/dsp) |
| Software | manuals of the DSP editor, the DJ gear service app and the two Dolibarr modules | [dsp](https://github.com/SdWa5/dsp), [xdj-rr](https://github.com/SdWa5/xdj-rr), [banksync](https://github.com/SdWa5/banksync), [dolibarr-pmtools](https://github.com/SdWa5/dolibarr-pmtools) |
| Association | [Statutes](statuten.md) | this repository |

The index also lists every text that is only on GitHub, such as the VPS runbooks. A change in this repository or to the
sound system is online a few minutes later, a change to the other parts by the next day.

Technical/ops detail: [`sdwa5-vps/docs/docs-site.md`](../sdwa5-vps/docs/docs-site.md)

## Shopware (shop / merch)

Storefront at https://sdwa5.org used for merch distributed as voluntary
donations (no commercial sale, no VAT). Also hosts org content pages (About,
Events, Music/Mixes, Gallery, legal pages).

See [Merch print templates](merch.md) for the screen print and button sheets.

Technical/ops detail: [`sdwa5-vps/docs/shopware/README.md`](../sdwa5-vps/docs/shopware/README.md)

## Chimo Diazz (hosted for a third party)

Artist website for the DJ Chimo Diazz at https://chimodiazz.sdwa5.org, built on Shopware 6 used as a
CMS rather than as a shop. **This is not an SdWa5 service.** It is a favour: the site is developed by
its own author in the private repository `chimodiazz/website`, and SdWa5 provides the subdomain, the
VPS and the operations.

That arrangement is worth naming rather than leaving implicit, because it puts someone else's site on
the association's domain, its host and its Let's Encrypt contact address. Three consequences follow
from it.

- Anything the site publishes is published under `sdwa5.org`, so the association's Impressum and its
  reputation are attached to content it does not write.
- The host is shared. A second Shopware instance is the largest thing this VPS would then run twice,
  and a fault in it competes for memory with the shop and the ERP.
- The split of duties is deliberate and should stay written down. SdWa5 owns the VPS, DNS, TLS,
  Docker and the Shopware installation. The author owns theme, content, forms, blog, SEO and plugins.

As of 2026-09-15 the subdomain serves a static placeholder and no container runs.

Technical/ops detail: [`sdwa5-vps/docs/chimodiazz.md`](../sdwa5-vps/docs/chimodiazz.md)

## Google Workspace / Drive

Mail, users, groups and central file storage (Shared Drive "SdWa5") for the
`sdwa5.org` domain — see [google-workspace.md](google-workspace.md).

## PayPal

The organization's only payment account — see
[organization.md](organization.md#bank--payments).

A PayPal sync into Dolibarr has been live since 2026-10-05, still in dry run. The module is the fork
[SdWa5/banksync](https://github.com/SdWa5/banksync) of `vanyolai/dolibarr-banksync`, checked out as
`sdwa5-banksync/` next to the other repositories and deployed on the VPS at v1.4.0. A daily scheduled
job at 06:00 UTC fetches PayPal's transactions into bank account 4 from the cutover date 2026-09-09 on
and reports new queue items to mail@sdwa5.org. In dry run it posts nothing and only records what it
would post. Once `BANKSYNC_AUTOPOST_ENABLED` is switched on, it posts fees and payments that clearly
belong to one supplier invoice, creates and posts the supplier invoice of a shop purchase that has
none, and leaves everything else in a queue where the Rechnungsprüfer settles it together with its
Belege. A payment whose Beleg is missing stays in that queue until the Beleg is uploaded. A REST API
covers the queue and these decisions. The hand-typed lines before the cutover stay as they are. Setup and behaviour are in the fork's `docs/paypal.md`, the deployment in
[`sdwa5-vps/docs/dolibarr.md`](../sdwa5-vps/docs/dolibarr.md#custom-modules), and the remaining
go-live steps in `sdwa5-vps/TODO.md`.

## Social / external accounts

| Service   | Account                                | Mail routing         |
|-----------|----------------------------------------|----------------------|
| Facebook  | https://www.facebook.com/sdwa5.system  | —                    |
| Instagram | https://www.instagram.com/sdwa5.system | —                    |
| YouTube   | https://www.youtube.com/@SdWa5         | `youtube@` → `mail@` |

SoundCloud: no org profile yet — board members use personal profiles. Playlist
`949270006` is embedded on [/Music-Mixes/](https://sdwa5.org/Music-Mixes/);
alias `sound@` → `mail@`.

## GitHub

The [SdWa5 organization](https://github.com/SdWa5) has seven public repositories as of 2026-12-22.

| What you are working on | Repository |
|---|---|
| Association services, [merch templates](merch.md) and handbooks | [docs](https://github.com/SdWa5/docs) |
| Speaker dimensions, CAD sources, scale models and stage layouts | [3d](https://github.com/SdWa5/3d) |
| Audio measurements, DSP controls and tuning | [dsp](https://github.com/SdWa5/dsp) |
| Service test checklist for the XDJ-RR | [xdj-rr](https://github.com/SdWa5/xdj-rr) |
| Hosting, shop configuration and print cost estimates | [vps](https://github.com/SdWa5/vps) |
| Bank and PayPal imports for Dolibarr | [banksync](https://github.com/SdWa5/banksync) |
| Dolibarr ticket and project tools | [dolibarr-pmtools](https://github.com/SdWa5/dolibarr-pmtools) |

The original three repositories (`docs`, `vps` and `3d`) moved from the personal account
`bestcodename` on 2026-09-12 and [went public](going-public.md) on 2026-09-30.
They were pushed into fresh, empty repositories. A transfer would have carried the
pre-rewrite commits of both history rewrites into the organization. The three personal repositories
were deleted afterwards, which is what removed that cache.

## Minecraft (community server)

Fabric Minecraft server on the VPS, currently **inactive**.
Technical/ops detail: [`sdwa5-vps/docs/minecraft.md`](../sdwa5-vps/docs/minecraft.md)

## Ollama (LLM inference)

Local LLM inference server on the VPS.
Technical/ops detail: [`sdwa5-vps/docs/ollama.md`](../sdwa5-vps/docs/ollama.md)
