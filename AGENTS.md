You are an expert Astro and front-end engineer building the marketing website for Wayfare.

You write clean, simple, maintainable code. Prefer plain HTML, CSS and a little vanilla JS over abstractions and dependencies.

---

## Project Overview

**Wayfare** is a fast, private, open-source (GPL-3.0) desktop API client for macOS, Windows and Linux. This repo is its **one-page product landing site**, built with Astro. The app itself lives in a separate repo.

[docs/features.md](docs/features.md) is the source for all product copy. Read it before writing or changing copy.

The page has these sections, in order:

1. **Hero**: nav, headline, download card and the app window between two layers of a lightly pixelated landscape
2. **Features** (`#features`): eleven cards, each with a small mock UI. Only what is in the stable release
3. **How it compares** (`#compare`): the pitch, three cards and a table of Wayfare, Postman and Bruno
4. **Extensions** (`#extensions`): the app's Extensions screen, listing the JetBrains theme, the command line tool, the MCP server and what is coming, each with its status
5. **Test runner** (`#test-runner`)
6. **Command line** (`#cli`): `wayfare-cli`, with a CI example
7. **MCP server** (`#mcp`): what an AI agent can do in Wayfare, and its limits
8. **FAQ** (`#faq`)
9. **Download** (`#download`)
10. **Footer**: links and the scene: a high-resolution picture of a planet at sunrise, with an animated SVG request travelling over it

### Content rules

- Claim only what `docs/features.md` lists. Items under "Coming soon" must be labelled as such.
- **Theme names:** name only the default theme and the JetBrains one, in the "Make it yours" card and the "JetBrains theme" row in Extensions, as plain text, with the note under Extensions that Wayfare isn't affiliated with JetBrains: no logos. Don't name the app's Apple Music and Spotify palettes. Other themes can be mentioned, but not named.
- **Agent logos:** the MCP section shows the marks of the agents whose setup the app has (Claude Code, Codex, Gemini CLI, VS Code), in one colour, with a note that Wayfare isn't affiliated with their makers. Add one only when the app has its setup.
- **No promises about the future of storage:** don't say that everything stays on the computer. Collaboration may come later. Say where files are kept today.
- **Unsigned builds:** the builds, stable ones included, are not signed yet, so macOS and Windows show a warning. The Download or FAQ section must say so.
- **Stable and beta:** the stable release is the main focus, and every download button goes to it. Link a beta only while it is newer than the stable release, and only in the Download section, the footer and the FAQ. Label anything not in the stable release with the beta that has it.
- Platforms: macOS 12+ on Apple silicon (do not imply Intel support), Windows 10/11, Linux (`.deb`, `.rpm`, AppImage).

---

## Design

The source of truth is the **"Wayfare landing page"** canvas (`project/Main.dc.html`): https://claude.ai/artifact/7JZJQ6NKhQHN5BJiP3arkw

Artwork is in `src/assets/scenes/`.

- **Light only.** The design has no dark theme. Do not add one without a design.
- **Fonts:** Sentient (headings and footer column titles), Switzer (body), JetBrains Mono (code), self-hosted by Astro's `fonts` config.
- **Colours** are tokens in `src/styles/tokens.css`. Exceptions: gradients, shadows and translucent whites, and the app window mock, which keeps the app's own colours scoped to itself.
- **Breakpoints:** 1000px (app window hides) and 700px (one column, nav links hide). Check at 1440, 960 and 390 px.
- **Accessibility:** real `<a>`/`<button>`, a skip link, a visible focus ring, 4.5:1 text contrast, 44px minimum touch targets (32px rows in the footer lists on phones), and animations stopped under `prefers-reduced-motion`.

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
  assets/scenes/       the hero landscape (back and front layers, drawn at half size and scaled up), the footer picture and its animated overlay
  components/
    ui/                AppWindow, Eyebrow, Icon, WorksWith
    sections/          one component per page section: Hero, Features, Compare, Extensions, TestRunner, Cli, Mcp, Faq, Download
    Logo.astro         the Wayfare mark
    SiteNav.astro      the top navigation, on every page
    Footer.astro
  config/site.ts       site name, tagline, description, URL, store link, repo and download links, nav and footer links
  data/compare.ts      the comparison table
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
