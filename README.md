# ÉLIXIR — Author Perfume Storefront

A single-page, fully responsive storefront for selling author / niche perfumes.
Built with plain HTML, CSS and vanilla JavaScript — no build step, no
dependencies, no external image assets.

## Features

- Fixed header with scroll state; desktop nav collapses to a hamburger menu
- Hero section with animated glow and key stats
- Filterable product collection (filter by fragrance family)
- About, process and contact sections with scroll-reveal animations
- Working cart: slide-in drawer, quantity controls, live totals,
  `localStorage` persistence and toast notifications
- Validated contact form
- CSS-only bottle visuals
- Adaptive for mobile, tablet and desktop (breakpoints at 900px and 680px)
- `prefers-reduced-motion` support

## Structure

| File | Purpose |
| --- | --- |
| `index.html` | Page markup |
| `styles.css` | Design system, layout, responsive breakpoints |
| `script.js` | Products, cart, filters, menu, form, animations |

## Run locally

Open `index.html` directly in a browser, or serve the folder:

```bash
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Customization

Product data lives in the `PRODUCTS` array at the top of `script.js`.
Brand colours and typography are defined as CSS custom properties in the
`:root` block of `styles.css`.
