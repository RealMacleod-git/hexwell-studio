# Hexwell Studio website

Source of the official Hexwell Studio site (hexwell.studio): an HTML mockup that will become a WordPress block theme.
Languages: EN now, RO/RU (Moldova) later. Prices in euros.

Live mockup: https://claude.ai/artifact/TVhncjHWRGdjUesEFXY8RS

## Structure
- `site/tokens.css`, `site/components.css` - design tokens and shared components.
- `site/home.html` - home page source. `python3 build.py` builds `index.html`.
- For each other page X:
  - sources: `X-main.html`, `X-extra.css`, `X.js`;
  - `python3 asmX.py` assembles `X.html`;
  - `python3 buildX.py` builds the published `X-pub.html`.
- Pages and their script suffixes:
  - Webflow: `asm.py` / `buildwf.py`
  - WordPress: `wp`
  - Landing: `lp`
  - Business: `bz`
  - Dashboards: `db`
  - Templates: `tc`
  - Custom design: `cd`
  - Work: `wk`
  - Migration: needs arguments:
    - `python3 asmmg.py mg-pricing-a.html migration.html`
    - `python3 buildmg.py migration.html migration-pub.html "Migration Page"`
- `site/img/` - images and screenshots; `site/assets/` - logo and icons.

## Checks (Playwright, run from the repo root)
- `node all.js` - every page at 1440 and 390 px: no horizontal scroll, no JS errors (expect `true 0` on each line).
- `node cd.js` - Custom design gallery.
- `node wk.js` - Work page: filter, project dialog, scroll width, errors.
