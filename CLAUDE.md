# okarthur-site

Static site for OkArthur, the practice of Steven Yule, chartered civil engineer.
Digital, data and AI for owners delivering more than one development at once,
in the GCC and the UK. Live at https://okarthur.com

## What this is

An Astro site. It lives entirely in `site/`. There is nothing to build at
the repo root.

The legacy hand-written HTML site, its Jekyll layer and its Python tooling
were removed when the site was cut over to Astro. Do not add Python
application code here. If you find references to `make`, Jekyll, `_layouts`
or `requirements.txt`, they are stale and should be deleted.

## Commands

Every npm command runs inside `site/`, never at the repository root. There
is no root `package.json`, so `npm install` or `npm run build` at the root
will not fail loudly; it will just do the wrong thing.

    npm install
    npm run dev       local dev server
    npm run build     writes site/dist
    npm run preview   serve the built site
    npm run check:meta  asserts titles fit Bing's 70 characters and meta
                        descriptions its 155, reads site/dist, so run it
                        after a build
    npm run check:llms  asserts every URL in llms.txt is a real route, also
                        reads site/dist, so run it after a build
    npm run check:text  asserts no curly quotes or em dashes reach the build
                        output, same again
    npm run check:voice  asserts the page copy has no fragments of four
                        words or fewer, at most one "rather than" and one
                        ", but" per page, no sentence over three commas
                        and none of the banned phrases, same again

The Open Graph card is generated, not hand-edited, and is not part of
`npm run build`. Regenerate it only when the card design changes:

    node scripts/og-card.mjs    writes site/public/og-default-v6.png

The site's own line drawings are generated too, by hand, from site/:

    python3 scripts/drawings/scenes.py   writes three SVGs to public/drawings

That script is the only reason `site/package.json` carries
devDependencies. `@resvg/resvg-js`, `subset-font` and `wawoff2` are pinned
to exact versions and are used by the card generator alone. Nothing in the
site's runtime imports them, and `npm run build` does not need them, so do
not "tidy them away" as unused.

## Layout

    site/src/pages/            routes (index, about, about/riyadh, work,
                               review, media, contact, privacy, terms, notes,
                               elsewhere, rss.xml, 404)
    site/src/content/notes/    notes collection, markdown, schema in
                               site/src/content.config.ts
    site/src/lib/schema.ts     shared JSON-LD Person/WebSite definitions
    site/scripts/og-card.mjs   generates the Open Graph card, run by hand
    site/scripts/drawings/     iso.py and scenes.py, which draw the site's
                               own isometric drawings, run by hand
    site/scripts/check-meta.mjs  title and meta description check, run in CI
    site/scripts/check-llms.mjs  llms.txt link check, run in CI
    site/scripts/check-text.mjs  curly quote and em dash check, run in CI
    site/scripts/check-voice.mjs  page copy register check, run in CI
    site/src/lib/feed.ts       feed title, description and path, imported by
                               rss.xml.ts and by the head in Base.astro
    site/src/lib/elsewhere.ts  writing and talks published by others, read
                               by the elsewhere page in full and by the Notes
                               index for its seven most recent
    site/src/lib/site.ts       contact email, LinkedIn URL and the Calendly
                               booking URL, each set once and used by the
                               layout
    site/src/styles/global.css the whole design, in the Steven Yule deck
                               style, the site's only stylesheet
    site/public/               copied verbatim into dist

`notes` is two files: `notes/index.astro` for the list and
`notes/[...slug].astro` for each note. `work`, `review`, `media` and
`elsewhere` are each an `index.astro` inside their own directory.

A note can name up to two others in a `related` frontmatter list, by file
name without `.md`, and they are shown above the bridge to the review. A name
that matches no published note fails the build, so renaming or drafting a
note means updating any note that points at it.

Published elsewhere entries are added to `site/src/lib/elsewhere.ts` once,
after checking the title, the byline and the date against the published page.
The date is as precise as the publisher gives it. If a publisher withdraws a
page, link the Internet Archive's copy and end `source` with "archived copy".

`site/public/` holds `CNAME`, `humans.txt`, `robots.txt`, `llms.txt`,
fonts, favicons, and `.well-known/security.txt`. Astro copies dotfiles and
dot-directories, so `.well-known/` survives the build.

## Design

`global.css` follows the Steven Yule Deck Style, the style of Steven's decks
and board papers, since November 2026. It replaced Datum version 2. The page
is always white and there is no dark mode. Blue, `--accent`, carries
structure, links and what exists. Red, `--pen`, carries the page's own point,
numbered markers and anything proposed, one idea per area. Rules carry the
structure and every corner is square. Nothing is set in capitals, labels are
bold and blue in sentence case, and the smallest text is 12px.

One family, OkArthur Sans, sets everything. Its four `@font-face` rules ask
for the installed Arial by name through `local()` and fall back to Arimo,
self-hosted from `@fontsource/arimo` 5.3.0 with its licence as
`arimo-OFL.txt`. Do not replace this with Arial at the head of a plain font
stack. Android aliases Arial to Roboto, so a fallback named after Arial
never loads there. The Charis SIL and IBM Plex Mono files from Datum stay in
`site/public/fonts` unreferenced, so their old URLs keep answering.

The deck's components live in section 12 of the stylesheet. They are the
kicker above each title, the band, the cover agenda on Home, the career strip
on About, the case figure, the column group, the drawn
columns, the question track and the flow. Wide components inside `.prose`
carry the `wide` class.

Drawings sit in `site/public/drawings`. The cover and career drawings are the
deck's PNGs converted to WebP at one and two times their displayed width. The
portfolio drawing and the two Review drawings are SVGs made by
`scripts/drawings/scenes.py`. Each drawing carries one idea in red and is
never cropped or recoloured.

The masthead carries an email action and a "Book 30 minutes" link to
Calendly. The footer is one line, the copyright and links to Contact,
LinkedIn, Media, Privacy and Terms. The drawing title block that carried a
sheet name and a revised date was removed in December 2026 at Steven's
request, along with `SITE_REVISED` and the `sheet` and `revised` props, so
there is no site-wide date to bump. There is no fade-in on scroll and no
client script. The stylesheet is the design.

Home shows the three ways in and, under them, the newest note with its date
and description. The newest is the published note with the latest
`pubDate`, so it changes when a note is added.

The portrait crops `steven-yule-portrait-360` and `-720`, in WebP and JPEG,
were cut once from `steven-yule.jpg` with sharp and are committed. The press
photo itself stays at full size for editors.

## Pages and URLs

`/about/riyadh/` is the case study for the Riyadh coordination plan, linked
from Home, from the About case figure and from llms.txt. It is the one page
that names Jacobs as the firm Steven worked for on the project and cites its
public pages, by Steven's decision of 12 December 2026. It names roles in the
team, not people. Every other page keeps to the employer firewall.

Routes build as directories, so pages are served at `/about/`, not
`/about.html`. The old `.html` URLs from the legacy site no longer exist.

Adding a page needs no sitemap edit. `@astrojs/sitemap` generates
`sitemap-index.xml` and `sitemap-0.xml` at build time. `rss.xml` is
generated from the notes collection, drafts excluded.

## Deployment

GitHub Pages, Source set to **GitHub Actions** (not "deploy from a
branch"). `.github/workflows/deploy.yml` runs on push to `main`: it builds
`site/` with `withastro/action@v6`, which installs, builds and uploads the
Pages artifact itself, then `actions/deploy-pages@v5` publishes it.

The custom domain survives because `site/public/CNAME` lands in the build
output. There is no CNAME file at the repo root and there must not be one.

Cloudflare Free sits in front, DNS on Cloudflare. Deploy sequence: merge to
`main`, wait for the deploy workflow to go green, then check the changed page
with a unique query string such as `?v=20260930a`. No Cloudflare purge is
needed. Cloudflare does not cache this site's HTML (every response is
`cf-cache-status: DYNAMIC`), and the GitHub Pages cache behind it sends
`max-age=600`, so a deploy is live within ten minutes. A page still stale
after that needs a fresh deployment, not a purge.

## CI

`.github/workflows/astro-ci.yml` runs on pull requests, on pushes to
`main`, on the 1st of each month at 03:17 UTC, and by hand from the Actions
tab. Jobs: `build`, `gitleaks`, `linkcheck`. These three are the required
status checks on `main`. The monthly run exists to catch an external link
that has rotted while nothing in the repository changed. Every job's token is
read-only, set at the top of the workflow.

`build` also runs `npm run check:meta` after the build, which fails the job
if a page's title or meta description is missing or overruns Bing's limits,
70 characters and 155. It also asserts that `og:title` agrees with `<title>`
on every page, that `og:site_name` reads OkArthur, and that the brand suffix
is present everywhere except the home page. It is a step of `build` rather
than a job of its own so that it can read the dist that build just produced,
and so that the required checks stay at three. Adding a fourth job would mean
editing branch protection, and the check would have to build the site a
second time to have anything to read.

`Seo.astro` appends `" | OkArthur"` to every title. A page that passes
`titleIsComplete` skips the suffix and supplies its whole title instead. The
home page is the only page that does, because with the suffix its title ran
to 78 characters. The prop governs `<title>` and `og:title` together, and
that is deliberate: a page is called one thing, not two. Nothing is lost from
a share unfurl, because `og:site_name` still carries the brand.

`build` also runs `npm run check:llms`, which fails the job if a URL in the
Pages section of `llms.txt` is not a route in the built sitemap. `linkcheck`
does not cover this: lychee reads the HTML in `dist`, and okarthur.com is
excluded from it in any case. Nothing else in the build links these URLs, so
without the check a renamed route leaves `llms.txt` pointing at a 404 and
nothing says so. The reverse is not asserted, because plenty of routes
belong in the sitemap and not in `llms.txt`: the individual notes, privacy,
terms.

`build` also runs `npm run check:text`, which fails the job if a curly quote
or an em dash reaches `site/dist`. Astro runs SmartyPants over markdown by
default, which rewrites the straight apostrophes in the note sources into
curly ones between `src` and `dist`. The sources were always clean, so a grep
of `src/` finds nothing and the characters appear only in the build.
`astro.config.mjs` sets `markdown.smartypants` to `false`; the check is what
stops a dependency bump quietly restoring the default. If a piece of copy
ever genuinely needs an em dash, change the check deliberately rather than
working around it.

`build` also runs `npm run check:voice`. The page copy was rewritten in
October 2026 in the register of the notes Steven wrote himself, full sentences
and few contrasts, because the earlier copy read as a brochure. The check
counts sentences of four words or fewer in each paragraph inside `<main>`, and
uses of "rather than" across the page, and fails above the limits set at the
top of the script. Since the language pass of 15 October it also fails on more
than one ", but" a page, on any sentence with more than three commas, and on
any phrase in its BANNED list, which holds the habits Steven has asked never
to see, such as "reading across", "sits" and "the seat". Add to that list
when a new habit appears. Paragraphs with the `meta` class are skipped, because
post-nominals and dates are meant to be terse, and so are individual notes,
whose voice is settled in Steven's writing project. If a limit is ever wrong,
change it in the script deliberately rather than padding a sentence to pass.

`linkcheck` runs lychee over `site/dist`. Its `--exclude` flags are
load-bearing and documented in the workflow: our own domain (canonical
tags point at routes that only exist once deployed), `linkedin.com`
(blocks automated clients, returning 403/429 from GitHub runners), and
`open.spotify.com`, `de.bentley.com`, `ice.org.uk`, `emerald.com`,
`newcivilengineer.com` and `ico.org.uk` (same anti-bot behaviour against
GitHub runners). The okarthur.com
exclusion was dropped once, in PR #39, on the mistaken belief the live
site made it obsolete. It broke the next PR that added a page and was
restored the same day in `90bf879`. Do not drop it again.

lychee retries a failing link four times, five seconds apart, with a
30-second timeout, because some hosts briefly refuse GitHub's runners. The
check failed once and passed on re-run after #93 and again after #97. The
named-link report found the cause on its first run, newcivilengineer.com
answering 403 to runners, and it is now excluded. When it does fail, the last
step names each failing link as a warning annotation and in a table in the
job summary, so the host is visible without the raw log. A lychee crash shows
as an error saying the report is not JSON. If one host keeps failing from
runners while working in a browser, exclude it with a comment, as for the
hosts above. If the link fails in a browser too, the page has gone, and the
link is what needs fixing. On 1 January 2027 the monthly run named both kinds
at once, ico.org.uk refusing the runner and two Jacobs pages that Jacobs had
withdrawn. An answer of 429 is accepted, because it means the host is
rate-limiting the runner and says nothing about the page.

## Supply chain

`site/.npmrc` sets `ignore-scripts=true`, so no package runs an install script
on `npm ci`, locally, in CI or inside `withastro/action`. The Shai-Hulud worms
spread through preinstall scripts. Nothing this site uses needs one, and the
built site is byte-identical with scripts off. `npm run` still runs the
scripts in `package.json`. If a future dependency needs its install script,
the build fails and says so, and that is the moment to decide.

Dependabot waits seven days after a release before proposing it, through
`cooldown` in `.github/dependabot.yml`, for npm and for Actions. Versions
published through hijacked maintainer accounts are usually found and pulled
within days. Security updates are not delayed.

`site/package.json` carries one `overrides` entry. It gives svgo, which Astro
installs, css-select 7.0.0 and css-what 8.1.0 in place of the versions it asks
for, because the older ones have open advisories, two of them high, and
svgo 4.1.0, the newest on 1 January 2027, has not moved yet. This site never
runs svgo. Its output was identical with and without the override, and so is
the built site. Dependabot does not update overrides. Remove the entry once
svgo asks for css-select 7 itself, then check `npm audit` still reports zero.

The two third-party actions, `lycheeverse/lychee-action` and
`withastro/action`, are pinned to commit SHAs with the version in a comment,
so a moved or compromised tag cannot change what runs. Dependabot updates a
pin and its comment together. The `actions/*` actions are GitHub's own and
stay on their major tags.

gitleaks runs in CI only. There is no longer a pre-commit hook. The job
downloads the gitleaks scanner at a pinned version, checks it against a pinned
SHA-256, and scans git history. It does not use gitleaks/gitleaks-action,
which needs a licence key held as a secret that Dependabot's pull requests
cannot read. Bump the version and checksum together.

## Facts that are easy to get wrong

The public contact address is stevenyule1@outlook.com, set once as
`CONTACT_EMAIL` in `site/src/lib/site.ts` and repeated by hand only in
`llms.txt`, `humans.txt` and `.well-known/security.txt`. It replaced
steven@okarthur.com in December 2026, when Steven decided to close the
Google Workspace mailbox behind the domain. `hello@okarthur.com` and
steven@okarthur.com are wrong wherever they appear.

The footer's copyright names Steven Yule, not OkArthur. OkArthur is the name
of his practice and is not a company, so nothing on the site asserts an
incorporated entity.

`site/public/.well-known/security.txt` is the real one.

`site/public/og-default-v2.png` to `og-default-v5.png` must not be deleted,
even though nothing in `site/src` references them any more. The live card is
`og-default-v6.png`, so the older four look like dead
assets and read as safe to remove. They are not. LinkedIn caches share renders
against the absolute image URL, and posts already in circulation still point
at them. Deleting any of them breaks the card on every one of those posts. The
same goes for any future v7: retire the reference, keep the file.

See `CARRYOVER.md` for copy that was drafted rather than written, and for
the open issues that go with it.
