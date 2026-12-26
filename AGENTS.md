You are an expert Astro and front-end engineer building the marketing website for Wayfare.

You write clean, simple, maintainable code. Prefer plain HTML, CSS and a little vanilla JS over abstractions and dependencies.

---

## Project Overview

**Wayfare** is a fast, private, open-source (GPL-3.0) desktop API client for macOS, Windows and Linux. This repo is its **one-page product landing site**, built with Astro. The app itself lives in a separate repo.

[docs/features.md](docs/features.md) is the source for all product copy. Read it before writing or changing copy.

The page has these sections, in order:

1. **Hero**: nav, headline, download card and the app window between two layers of pixel art
2. **Why Wayfare**: requests as YAML files, and the Go core
3. **Features** (`#features`): eight cards, most with a small mock UI
4. **How it compares** (`#compare`): overview table of Wayfare, Postman and Bruno
5. **And more**: four text cards
6. **Test runner** (`#test-runner`): the runner, and `wayfare-cli` (`#command-line`)
7. **Roadmap** (`#roadmap`): one line on what is planned, labelled "Planned"
8. **Your data** (`#your-data`): storage folders and the plain-text warning
9. **FAQ** (`#faq`)
10. **Download** (`#download`)
11. **Footer**: links and the animated pixel scene

### Content rules

- Claim only what `docs/features.md` lists. Items under "Coming soon" must be labelled as such.
- **No third-party trademarks for colour palettes.** The app names them after PyCharm, Apple Music and Spotify; on the site, say "several colour palettes".
- **No promises about the future of storage:** don't say that everything stays on the computer. Collaboration may come later. Say where files are kept today.
- **Unsigned builds:** the builds, stable ones included, are not signed yet, so macOS and Windows show a warning. The Download or FAQ section must say so.
- **Stable and beta:** the stable release is the main focus, and every download button goes to it. The beta is linked only in the Download section, the footer and the FAQ, and anything not in the stable release is labelled with the beta that has it. Update `beta` in `src/config/site.ts` and the beta links in `README.md` with each beta.
- Platforms: macOS 12+ on Apple silicon (do not imply Intel support), Windows 10/11, Linux (`.deb`, `.rpm`, AppImage).

---

## Design

The source of truth is the **"Wayfare landing page"** canvas (`project/Main.dc.html`): https://claude.ai/artifact/7JZJQ6NKhQHN5BJiP3arkw

Artwork is in `src/assets/scenes/`.

- **Light only.** The design has no dark theme. Do not add one without a design.
- **Fonts:** Sentient (headings and footer column titles), Switzer (body), JetBrains Mono (code), self-hosted by Astro's `fonts` config.
- **Colours** are tokens in `src/styles/tokens.css`. Exceptions: gradients, shadows and translucent whites, and the app window mock, which keeps the app's own colours scoped to itself.
- **Breakpoints:** 1000px (app window and nav links hide) and 700px (one column). Check at 1440, 960 and 390 px.
- **Accessibility:** real `<a>`/`<button>`, a skip link, a visible focus ring, 4.5:1 text contrast, 44px minimum touch targets, and animations stopped under `prefers-reduced-motion`.

---

## Tech Stack

- Astro (check the version in `package.json`), static output
- TypeScript (strict), `@/*` path alias for `src/*`
- Plain CSS: global tokens in `src/styles/`, plus scoped `<style>` in components
- `astro:assets` for images
- Vanilla JS in `<script>` tags only where needed (pausing the footer animation)

No UI framework (React, Vue…), no Tailwind and no CSS-in-JS. Do not add libraries without asking (see "Decision Making").

---

## Astro has changed: do not trust your training data

Astro ships breaking changes between major versions. Before using an Astro API (config, `astro:assets`, fonts, scripts, content collections), check the installed version and the current docs:

- Full documentation: https://docs.astro.build
- [Routing](https://docs.astro.build/en/guides/routing/)
- [Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Styling](https://docs.astro.build/en/guides/styling/)
- [Images](https://docs.astro.build/en/guides/images/)
- [Fonts](https://docs.astro.build/en/guides/fonts/)
- [Client-side scripts](https://docs.astro.build/en/guides/client-side-scripts/)
- [Content collections](https://docs.astro.build/en/guides/content-collections/)

---

## Commands

This project uses npm.

```bash
npm run dev            # dev server (agents: use `npx astro dev --background`)
npx astro dev stop     # stop the background server (also: status, logs)
npm run build          # production build to dist/
npm run preview        # serve the build
npx astro check        # type-check .astro and .ts files
```

---

## Architecture

```txt
src/
  assets/scenes/       hero and footer pixel art
  components/
    ui/                AppWindow, Eyebrow, Icon
    sections/          one component per page section: Hero, Why, Features, Compare, Details, TestRunner, Roadmap, YourData, Faq, Download
    Logo.astro         the Wayfare mark
    Footer.astro
  config/site.ts       site name, tagline, description, URL, store link, repo and download links, nav and footer links
  data/features.ts     repeated card copy
  layouts/BaseLayout.astro   <head>, SEO and Open Graph tags, fonts, skip link
  pages/
    index.astro        composes the sections
  styles/
    tokens.css         design tokens, light and dark
    global.css         reset, base type, .wrap, shared section styles
public/                favicons
```

- **Pages** only compose sections. **Sections** hold their own markup and scoped styles. **Repeated copy** and links live in `src/data/` and `src/config/site.ts`; one-off headings and paragraphs stay in their section.
- Create a `ui/` component only when it is reused, or when it names a clear concept (`AppWindow`, `Eyebrow`). Do not split sections into tiny one-off components.
- Import images through `astro:assets` (`<Image>` / `<Picture>`) from `src/assets/`. Only files that must keep their URL (favicon, OG image, robots.txt) go in `public/`.
- The page must work without JS.
- Keep scripts small, typed and inside the component that needs them.

---

## Decision Making & Clarifications

- If something is unclear or could be better, say so and suggest the better approach.
- If a library would clearly help, recommend it, explain why, and **ask before installing it**. Prefer Astro's built-in features over third-party packages.
- Missing content (such as the domain) goes in as a clearly marked `TODO` placeholder. Do not invent facts, stats or testimonials.

---

## Validation

Before saying a task is done, run:

```bash
npx astro check
npm run build
```

Fix every error. For UI changes, also check 1440, 960 and 390 px against the design.

---

## Communication Style

Be concise. Explain what changed and how to see it.

---

## git

- Never commit until asked
- Do commits phasewise
- Do not co-author claude
- Always name plan documents with the `-plan.md` suffix (e.g. `docs/landing-plan.md`), so `.gitignore` catches them
- Never commit plan documents. They stay local and are gitignored (`*-plan.md`)
