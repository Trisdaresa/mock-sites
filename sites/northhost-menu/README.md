# Northhost · dropdown nav — mock site modelled on one.com

A variant of [`../northhost/`](../northhost/): identical page below the header, but the
navigation carries **dropdown panels** — a simple panel for Domains and Email, a
two-column **mega-menu** for Hosting. Same brand, same copy; only the header behaviour
differs, so the two can be compared side by side.

| | |
|---|---|
| Modelled on | one.com (structure only) |
| Type | Hosting landing page · navigation variant |
| Preview | <https://trisdaresa.github.io/mock-sites/sites/northhost-menu/> |

## Files

| File | Purpose |
|---|---|
| `index.html` | Markup and content, incl. the dropdown header |
| `assets/style.css` | Parent stylesheet + a "Dropdown navigation" block and its mobile rules |
| `assets/app.js` | Parent behaviour + a self-contained dropdown controller |

## Header behaviour

| | |
|---|---|
| Open / close | Click, tap, or Enter/Space on the trigger |
| Keyboard | Tab into the panel; `Escape` closes and returns focus to the trigger |
| Pointer | Panel closes when focus leaves the item, or on a click outside |
| Mobile ≤ 860 px | Same markup becomes an inline accordion inside the burger panel — no second copy of the menu in the HTML |

The trigger is a `<button aria-expanded aria-controls>`, the panel a plain `<div>`
toggled with the `hidden` attribute, so the state is announced and the links stay
unreachable while closed. There is deliberately **no hover-to-open**: a hover-only menu
is unusable on touch and unreachable by keyboard, and hybrid hover-plus-click menus
flicker when the two disagree.

## What differs from `../northhost/`

| | northhost | northhost-menu |
|---|---|---|
| Nav | six flat anchor links | three dropdowns + two flat links |
| Panels | — | two simple panels, one two-column mega-menu |
| Extra code | — | ~45 lines of nav markup, ~90 lines of CSS/JS |

Everything else — hero, search demo, cards, splits, pricing toggle, FAQ — is unchanged
and documented in [`../northhost/README.md`](../northhost/README.md).

## What is mocked

- Same as the parent site: the domain search is a local simulation, the plan buttons are
  in-page anchors, and no form submits anywhere.
- Menu panel links are in-page anchors; there are no category pages behind them.

## To make it real

Same integration list as the parent (registrar API, payments, provisioning). For the menu
itself the only real work is routing: each panel link becomes a category page href.

## Security notes

- No new user input: the dropdowns take no input, fetch nothing, render nothing dynamic.
- Menu content is static markup, so there is no template or `innerHTML` path to inject into.

## Brand swap

`northhost` in `index.html`; `--brand` / `--brand-dk` in `assets/style.css`.
