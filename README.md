![Wayfare: a private, open-source desktop API client for macOS, Windows and Linux](public/og.png)

# Wayfare

A fast, private, open-source desktop API client for macOS, Windows and Linux. Your requests are plain files you can read, diff and keep in git. No account, no cloud, no sign-up.

**[Website](https://wayfare.aquilox.com)** · **[Download](https://github.com/aquilox-hq/wayfare/releases/latest)** · **[1.1 beta](https://github.com/aquilox-hq/wayfare/releases/tag/v1.1.0-beta.1)** · **[App source](https://github.com/aquilox-hq/wayfare)**

> This repository holds the Wayfare website. The app lives in [aquilox-hq/wayfare](https://github.com/aquilox-hq/wayfare).

## Why Wayfare

- **Local-first.** Requests go straight from the app, not a browser, so CORS doesn't get in the way.
- **Plain files.** Each request is a readable YAML file that is easy to diff and keep in git.
- **Small and quick.** The core is written in Go.
- **Open source.** GPL-3.0.

## Features

| | |
| --- | --- |
| **Requests** | Every HTTP method including `QUERY`. JSON, text, form, file and binary bodies. `{{variables}}`. Bearer, Basic, API key and OAuth 2.0 client credentials. |
| **Responses** | Timing breakdown, JSONPath filtering, search, previews for images, PDFs and HTML, a hex view, and bodies up to 200 MB. |
| **Organisation** | Collections, folders, tabs, history and shared environments. |
| **Scripts and tests** | JavaScript with the `wa.*` API, in a sandbox. Most Postman `pm.*` scripts run as they are. |
| **Collection runner** | Iterations, delays, a live log and JSON or JUnit XML export for CI. |
| **Command line** | `wayfare-cli` runs a saved collection in a terminal or CI, with JSON or JUnit XML reports. |
| **Console** | Every request as it went over the wire, redirects included. |
| **Import and export** | Import Postman, OpenAPI 3, Bruno and cURL. Export to Postman v2.1 or Wayfare JSON, or copy as cURL. |
| **Comfort** | Command palette, keyboard shortcuts, dark and light themes. |

## Coming soon

- Load testing
- MCP servers
- Mock server
- Themes as extensions
- GraphQL, gRPC and WebSocket requests

## Download

Get the [stable release](https://github.com/aquilox-hq/wayfare/releases/latest) or the [1.1 beta](https://github.com/aquilox-hq/wayfare/releases/tag/v1.1.0-beta.1).

| Platform | Supported |
| --- | --- |
| macOS | 12 or later, Apple silicon |
| Windows | 10 and 11 |
| Linux | `.deb` (Ubuntu 24.04+, Debian 13+), `.rpm` (Fedora), AppImage |

**Unsigned builds:** the builds aren't signed yet, so macOS and Windows show a warning the first time you open Wayfare.

## Your data

Requests, environments, history and runs are kept in a `wayfare` folder on your computer:

| Platform | Folder |
| --- | --- |
| macOS | `~/Library/Application Support/wayfare` |
| Windows | `%AppData%/wayfare` |
| Linux | `~/.config/wayfare` |

**Heads up:** environment values are stored as plain text, API keys included.

## Working on the website

Built with [Astro](https://astro.build). Needs Node 22.23.4 or later.

```bash
npm install
npm run dev       # local dev server
npm run build     # production build in dist/
npm run preview   # serve the build
```

Product copy comes from [docs/features.md](docs/features.md), and contributor conventions are in [AGENTS.md](AGENTS.md). Pushing to `main` deploys to GitHub Pages.
