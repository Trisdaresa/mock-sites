# mock-sites

A collection of **mock marketing websites**, each one built as a hand-written static
page modelled on a real site's *layout architecture*. One repo, one folder per site,
no build step, no dependencies.

Everything here is public-facing demo material: original copy, invented brands, no
client data.

## The sites

<!-- SITES:TABLE:START -->
| Site | Modelled on | What it demonstrates | Preview |
|---|---|---|---|
| `northhost` | one.com | Hosting landing page: domain search, product cards, feature splits, price toggle, FAQ | [open](sites/northhost/) |
| `northhost-menu` | one.com | Dropdown + mega-menu header with keyboard and touch handling | [open](sites/northhost-menu/) |
| `northhost-icons` | one.com | Icon-heavy: inline SVG sprite, 12-tile feature grid, icon chips and nav | [open](sites/northhost-icons/) |
| `gsm-mailcow-theme` | one.com (admin) | mailcow theme: CSS-only reskin, light + dark, installable | [open](sites/gsm-mailcow-theme/) |
<!-- SITES:TABLE:END -->

Or browse the gallery: **https://trisdaresa.github.io/mock-sites/**

## Structure

```
mock-sites/
├── index.html            # gallery page that links every demo (this is the Pages homepage)
├── sites/
│   └── northhost/        # one folder per site — index.html + assets/, self-contained
│       ├── index.html
│       ├── assets/
│       │   ├── style.css
│       │   └── app.js
│       └── README.md     # what was modelled, what's mocked, what to wire up
├── _template/            # starter for the next site (copied by new-site.sh)
└── new-site.sh           # scaffolds sites/<slug>/ and registers it in the gallery + table
```

Rules that keep the structure obvious as it grows:

- **A site is a folder.** Everything it needs lives under `sites/<slug>/`, with
  `index.html` at its root and relative asset links (`assets/style.css`). That makes the
  folder droppable onto any host — Pages, Netlify, a cPanel `public_html` — unchanged.
- **No shared assets between sites.** Duplication is cheaper than a broken demo when you
  copy one folder out to a client.
- **No build step.** Open `index.html` directly, or serve the repo root.
- **Reusable pieces get their own demo, not a shared library.** The dropdown / mega-menu
  header lives in `sites/northhost-menu/` — copy its `.nav__*` CSS block and the
  dropdown controller from `app.js` into the next site that needs one.
- **Each site has a README** naming what was borrowed (structure only), what is mocked,
  and what would have to be wired to make it real.

## Preview locally

```bash
./new-site.sh            # (optional) not needed to view
python3 -m http.server 8080   # from the repo root
```

- Gallery → <http://localhost:8080/>
- One site → <http://localhost:8080/sites/northhost/>

Opening `sites/northhost/index.html` in a browser directly also works — there are no
fetches, no module imports, no CDN calls.

## Add a new site

```bash
./new-site.sh acme-saas "Acme SaaS" "linear.app"
```

That creates `sites/acme-saas/` from `_template/`, and adds a card to the gallery and a
row to the table above. Then work through the checklist printed at the end of the
script. Manually it's three edits: copy `_template/`, add the card, add the table row.

## Publishing

GitHub Pages serves `main` from the repo root:

```bash
gh api -X POST repos/Trisdaresa/mock-sites/pages \
  -f 'source[branch]=main' -f 'source[path]=/'
```

New sites go live at `https://trisdaresa.github.io/mock-sites/sites/<slug>/` as soon as
the push lands and the build finishes. Pages requires the repo to be **public** on a
free account — that is why this repo holds demo content only.

## The house rules (read before the second site)

1. **Borrow the architecture, never the content.** Section order, hero placement,
   pricing layout — yes. Copy, brand, logo, palette, customer quotes — no. Those are
   copyright and trademark. Each site carries a "demo site, not affiliated with X" line
   in the footer; keep it.
2. **Zero dependencies.** Hand-written HTML + one CSS + one JS. No CDN fonts, no icon
   library, no trackers. It also means no cookie banner obligation.
3. **Typed input renders through `textContent`, never `innerHTML`.** Every site has some
   form field or search box; the sanitizer goes in from the start, and the cleaned value
   is written back into the input.
4. **Fake behaviour is labelled on the page**, in a visible banner, and the site's
   README names what to wire up. A demo that looks live gets quoted to a customer.
5. **Verify in a real browser at 1440 px and 390 px** before calling a site done —
   desktop full page, mobile full page, mobile nav open, and `scrollWidth == clientWidth`.
