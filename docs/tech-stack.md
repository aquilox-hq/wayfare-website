# Wayfare website: tech stack and design details

This covers the website in this repository. The Wayfare app has its own repository.

## Stack

| Area | Choice |
| --- | --- |
| Framework | [Astro](https://astro.build) 7 (`^7.5.2`), static output |
| Language | TypeScript, strict, with `@/*` as an alias for `src/*` |
| Styling | Plain CSS: global tokens and base styles, plus scoped `<style>` in components |
| Scripts | Vanilla JS, only where needed (pausing the footer animation) |
| Images | Pixel art in `src/assets/scenes/` |
| Runtime | Node 22.23.4 or later, npm |
| Hosting | GitHub Pages at [wayfare.aquilox.com](https://wayfare.aquilox.com) |

Astro is the only runtime dependency. `@astrojs/check` and `typescript` are dev dependencies, for `npx astro check`. There is no UI framework, Tailwind or CSS-in-JS.

The app itself is built with Go, Wails v3, SolidJS and Tailwind CSS.

## Fonts

| Use | Font | Source | Weights | CSS token |
| --- | --- | --- | --- | --- |
| Headings, footer column titles | [Sentient](https://www.fontshare.com/fonts/sentient) | Fontshare | 400, 500, with italics | `--font-serif` |
| Body text | [Switzer](https://www.fontshare.com/fonts/switzer) | Fontshare | 400, 500, 600, 700, 800 | `--font-sans` |
| Code | [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) | Google Fonts | 400, 500, 700 | `--font-mono` |

Astro downloads the fonts at build time and serves them from the site, so visitors make no requests to font services.

To change a font, update:

1. `fonts` in `astro.config.mjs`
2. The `--font-*` mapping in `src/styles/tokens.css`
3. The `<Font>` tag in `src/layouts/BaseLayout.astro`

## Colours and theme

- Colours are tokens in `src/styles/tokens.css`. Gradients, shadows, translucent whites and the app window mock are the exceptions.
- The site is light only.

## Layout and accessibility

- Main breakpoints: 1000px (app window and nav links hide) and 700px (one column). Check pages at 1440, 960 and 390px.
- Skip link, visible focus ring, and 4.5:1 text contrast as the target.
- Touch targets are at least 44px. Footer links are tighter for mouse users only.
- Animations stop under `prefers-reduced-motion`.
- The page works without JavaScript.

## Project structure

```txt
src/
  assets/scenes/   hero and footer artwork
  components/      ui/, sections/, Logo and Footer
  config/site.ts   site details and links
  data/            repeated card copy
  layouts/         <head>, SEO tags and fonts
  pages/           index.astro
  styles/          tokens.css and global.css
public/            favicons, share image, robots.txt, sitemap
```

## Commands

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the build
```

## Deployment

Pushing to `main` builds the site and publishes it to GitHub Pages (`.github/workflows`).

## Related

- [features.md](features.md): the source for product copy
- [AGENTS.md](../AGENTS.md): contributor conventions
