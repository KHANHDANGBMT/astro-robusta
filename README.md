# Robusta: a free Astro theme for coffee shops

Robusta is a bilingual (Vietnamese / English) [Astro](https://astro.build) theme for cafés, coffee shops and small F&B brands. It is fast, has no JavaScript framework, and is ready for local search.

Made by [Mohy](https://mohy.io.vn/), a web design studio in Buôn Ma Thuột, Đắk Lắk.

## Features

- **Vietnamese + English** with Astro i18n routing (`/` and `/en/`) and `hreflang` links.
- **Menu as data:** edit `src/data/menu.ts`. Prices are formatted per locale (`25.000đ` / `25,000 ₫`).
- **Local SEO built in:** `CafeOrCoffeeShop` JSON-LD with opening hours and the full menu.
- **Live "Open now" badge** computed in Vietnam time (`Asia/Ho_Chi_Minh`).
- **No stock photos:** the hero is an SVG phin filter, so the theme ships with zero image licensing issues.
- Embedded Google Map, sticky header, accessible focus states, `prefers-reduced-motion` support.
- Self-hosted fonts (Fraunces + Be Vietnam Pro), both with full Vietnamese diacritics.

## Quick start

```sh
pnpm create astro@latest -- --template KHANHDANGBMT/astro-robusta
cd your-project
pnpm dev
```

Or clone this repository and run `pnpm install && pnpm dev`.

## Make it yours

| What | Where |
|---|---|
| Name, phone, address, opening hours, booking link | `src/data/site.ts` (`site`) |
| All page text, in both languages | `src/data/site.ts` (`copy`) |
| Menu | `src/data/menu.ts` |
| Colours and fonts | `src/styles/global.css` (`:root`) |
| Domain | `SITE` env var, or `site` in `astro.config.mjs` |

To deploy under a sub-path (for example GitHub Pages), set `BASE=/repo-name` when building. `.github/workflows/deploy.yml` does this for you.

## Credit

The footer has a small "designed by Mohy" link. Keeping it is optional but appreciated. It helps a small studio keep making free themes.

## License

MIT © [Mohy](https://mohy.io.vn/)
