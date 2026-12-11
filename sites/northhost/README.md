# Northhost — mock site modelled on one.com

One-page hosting marketing site. Same **page architecture** as one.com; brand, copy,
prices and testimonials are invented.

| | |
|---|---|
| Modelled on | one.com (structure only) |
| Type | Hosting / domain reseller landing page |
| Preview | <https://trisdaresa.github.io/mock-sites/sites/northhost/> |

## Files

| File | Purpose |
|---|---|
| `index.html` | All markup and content |
| `assets/style.css` | Design tokens + layout + breakpoints (1024 / 860 / 560 px) |
| `assets/app.js` | Sticky header, mobile nav, pricing toggle, simulated domain search |

No build step, no dependencies, no network calls. Open `index.html` directly or serve
the repo root: `python3 -m http.server 8080` → `/sites/northhost/`.

## Section flow

nav → hero with inline domain search + TLD price chips → trust/stat band → four
product cards → three alternating feature splits (security / control / support, each
with a div-built UI mock) → testimonials → pricing with annual-monthly toggle →
FAQ accordion → support cards → dark CTA banner → 4-column footer.

## What is modelled from one.com

- Hero promise with the search box as the primary action, per-TLD pricing chips.
- The four-product "everything in one place" split: domain, hosting, email, builder.
- Trust/stat band, customer quotes, FAQ block, 24/7 support section, closing CTA.
- Hosting pricing convention: intro price and renewal price shown together, annual by
  default with a monthly toggle.

## What is deliberately not copied

Brand, logo, palette, copy and testimonials are original. No text or imagery was taken
from one.com — the layout pattern is the only thing borrowed.

## What is mocked

- **The domain search.** Availability is a deterministic local hash; `google`,
  `facebook` and `one` are hardcoded as taken. A "Demo only" line sits under the results
  and a "Simulated results" header sits on the panel.
- **The plan CTAs and cart** are anchors to `#pricing`; nothing is added to a cart.
- **The stats** (1.4M sites, 99.98% uptime, 2m48s reply) are invented placeholders.

## To make it real

1. **Registrar API** for availability + registration: ResellerClub/LogicBoxes (best
   IDR and `.id` coverage), Namecheap, OpenSRS. Flow: `domains/available` →
   `domains/create` → point NS at your DNS. `.id` needs a PANDI-accredited route.
2. **Payments**: Midtrans or Xendit (cards, VA, e-wallet, IDR) or Stripe for USD.
3. **Provisioning hook**: create the hosting account after payment (cPanel/DirectAdmin
   API or your own panel) and write the DNS zone.
4. **Server-side validation** of the domain string: same `[a-z0-9.-]` rules, ≤ 253
   chars, no leading/trailing hyphen per label. Never trust the client-cleaned value.
   Rate-limit the availability lookup.

## Security notes (tested, not just reviewed)

- The domain input is sanitised to `[a-z0-9.-]` and rendered with
  `textContent`/`createElement` only — never `innerHTML`. Submitting
  `kopi<script>alert(1)</script>` renders as inert text; browser check reported 0
  injected `<script>` nodes.
- No external scripts, fonts or trackers: no third-party supply-chain surface, no
  cookie banner obligation.
- All forms are inert (`preventDefault`); nothing is submitted anywhere.

## Brand swap

`northhost` in `index.html`; `--brand` / `--brand-dk` in `assets/style.css`. Plan prices
live in the `.amt` `data-year`/`data-month` attributes and the matching `.plan__note`
attributes, so only those four values per card need editing.
