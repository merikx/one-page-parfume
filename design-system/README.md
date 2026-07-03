# @elixir/ui

The **ÉLIXIR design system** — React components and design tokens reverse-engineered
from the author-perfume storefront in this repo. Same visual language (warm gold on
deep aubergine, serif display + humanist sans), packaged as reusable, typed components
with a light/dark theme.

## Install & use

```bash
npm install   # from design-system/
npm run build # emits dist/ (ESM + CJS + .d.ts + styles.css)
```

```tsx
import { Button, ProductCard, ThemeToggle } from "@elixir/ui";
import "@elixir/ui/styles.css";

export function Example() {
  return (
    <ProductCard
      name="Nuit Noir"
      tag="Bestseller"
      notes="Oud · black plum · frankincense"
      volume="50 ml · parfum"
      price="8 900 ₴"
      bottleFrom="#3a2b3f"
      bottleTo="#1c1420"
      addLabel="Add to cart"
      onAdd={() => {}}
    />
  );
}
```

## Theming

The palette lives entirely in CSS custom properties (see `src/tokens.css`). Dark is the
default; light applies automatically under `prefers-color-scheme: light`, and an explicit
`data-theme="light" | "dark"` on the root element overrides the OS preference in both
directions. The `<ThemeToggle>` is controlled — persist the value yourself (e.g. in
`localStorage`) and stamp it on `document.documentElement.dataset.theme`.

## Styling idiom

Components are **class-based** and self-contained — you don't write CSS to use them; you
pass props. All classes are namespaced `elx-*` and defined in `styles.css`, which `@import`s
`tokens.css`. To restyle globally, override the `--elx-*` tokens; don't hand-author `elx-*`
classes in app code.

Token families: neutrals (`--elx-bg`, `--elx-surface`, `--elx-text`, `--elx-muted`,
`--elx-line`), brand gold (`--elx-gold`, `--elx-gold-soft`, `--elx-accent-text`,
`--elx-accent-ink`), radii (`--elx-radius`, `--elx-radius-sm`, `--elx-radius-pill`),
spacing (`--elx-space-1…6`), and type (`--elx-serif`, `--elx-sans`).

## Components

| Component | Purpose |
| --- | --- |
| `Button` | Primary (gold gradient) / ghost CTA |
| `Chip` | Pill filter with `active` state |
| `Tag` | Small uppercase product badge |
| `Eyebrow` / `Title` | Section label + serif display heading |
| `Stat` | Hero figure + caption |
| `Field` | Labelled input / textarea |
| `Bottle` | Decorative CSS flacon (per-scent colours) |
| `ProductCard` | Catalogue tile (composes `Bottle` + `Tag`) |
| `ThemeToggle` | Controlled light/dark icon button |
| `LangSwitch` | Compact inline language switcher |

Fonts (Cormorant Garamond + Jost) are referenced by the tokens but not bundled — load them
in your host app, or the system falls back to Georgia / system sans.
