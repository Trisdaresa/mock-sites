# __NAME__ — mock site modelled on __MODELLED__

One-page static site. Structure borrowed from __MODELLED__; brand, copy, colour and
numbers are invented.

## Files

| File | Purpose |
|---|---|
| `index.html` | All markup and content |
| `assets/style.css` | Design tokens + layout + breakpoints (1024 / 860 / 560) |
| `assets/app.js` | Sticky header, burger nav, price toggle, form handling |

## Preview

From the repo root: `python3 -m http.server 8080` → <http://localhost:8080/sites/__SLUG__/>
(or open `index.html` directly — no fetches, no dependencies).

## What is modelled

- Section order and the placement of the primary action (see the numbered comments in `index.html`).
- Pricing convention: intro price and renewal price stated together, annual default with a monthly toggle.

## What is mocked

<!-- Be specific. Delete this line and list each fake: is the form inert, is the checkout a stub,
     are the numbers invented? Every mocked thing needs either a labelled banner on the page or a
     sentence here. -->

- Nothing submits anywhere; the forms call `preventDefault()`.

## To make it real

<!-- Registrar / payment / provisioning / email — whatever this page promises. -->

## Security notes

- Typed input is rendered with `textContent` / `createElement`, never `innerHTML`.
- No external scripts, fonts or trackers: no third-party supply chain, no cookie banner owed.

## Brand swap

`__SLUG__` / `__NAME__` in `index.html`; `--brand` and `--brand-dk` in `assets/style.css`.
