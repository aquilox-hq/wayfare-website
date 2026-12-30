# Wayfare: features for the landing site

The source for all product copy. Do not claim anything that is not listed here.

Checked against 1.1.1 (stable) on 2026-12-29.

## The pitch, in a line

A fast, private, open-source desktop API client for macOS, Windows and Linux. Your requests are plain files you can read, diff and keep in git.

## Send requests

- Every HTTP method, including `QUERY`, with colour-coded methods.
- Bodies as JSON, text, form fields, file uploads or raw binary.
- `{{variables}}` in the URL, headers, body, form fields and sign-in fields.
- Sign in with a bearer token, Basic auth, an API key (in a header or the query) or OAuth 2.0 client credentials. The OAuth token is fetched and refreshed for you.
- A folder or collection can set the sign-in, and its requests inherit it.
- Settings for redirects, retries, connection reuse, cookies, timeout and TLS verification.
- Requests go out from the app itself, not a browser, so there's no CORS in the way.

## Understand the response

- Status, time and size at a glance.
- A timing breakdown: DNS, TCP, TLS and time to first byte.
- Headers, cookies and the results of your tests.
- Bodies up to 200 MB. Up to 32 MB shows on screen (8 MB in hex); search and filtering cover the whole body.
- JSON is indented and coloured, even in very large or minified responses.
- Filter JSON with JSONPath (`$..id`, `[*]`, `..key`) across the whole body.
- Find in the body, with every match highlighted.
- Previews for images, PDFs and HTML. HTML previews in a locked sandbox.
- A hex view for binary data.
- Save the whole body to a file.

## Organise your work

- Collections and folders, with each request saved as its own readable YAML file. They are easy to diff and to keep in git.
- Requests changed outside the app, such as by `git pull`, show when you return to its window.
- Tabs for open requests, with a prompt before closing unsaved work. When they do not all fit, a button says how many are open and lists them with a filter.
- Saved requests that were open in tabs open again at the next start. New requests and unsaved changes do not.
- Quitting asks first if unsaved work would be lost or a run would stop.
- Who last modified a request, and when, shows after its name.
- Rename, move and duplicate requests, folders and collections.
- History of every send for each collection (the newest 200), with secrets stripped out.

## Environments and variables

- Environments shared across every collection, edited in a table or as JSON.
- Values marked as Secret are hidden on screen, encrypted on disk and left out of exports.
- Duplicate an environment, and see which one is active at a glance.
- Mark an environment as protected, such as production: Send turns red and names it while it is in use.

## Scripts and tests

- Before scripts and test scripts in JavaScript (the `wa.*` API).
- Most Postman `pm.*` scripts run as they are. `pm.sendRequest` and `require()` do not.
- Scripts are sandboxed: no network or file access, and a 5-second limit.
- Tests show as passed or failed, with the reason.

## Collection runner

- Run a folder or a whole collection in order.
- Variables carry from one request to the next.
- Delay, iterations, pause and stop.
- A run sends at most 5,000 requests.
- A live log and a results page that stay fast with thousands of rows.
- Test history keeps your last 50 runs, and shows a stopped run as neither passed nor failed.
- Export a run as JSON or JUnit XML for CI.

## Command line

- `wayfare-cli` runs a saved collection, or one folder of it, without the app, in a terminal or a CI pipeline.
- It exits with an error when a request or a test fails.
- Reports as JUnit XML or JSON.
- Takes an environment, single variables, and secrets from the shell's own variables.
- Installed from Settings → Extensions, or downloaded for Linux, macOS (Apple silicon) or Windows. It needs nothing else installed.
- Guide, with GitHub Actions and GitLab examples: `docs/cli.md` in the app repo.

## AI agents

- A built-in MCP server lets an agent use Wayfare: build requests, send them, write tests, run collections and fix what fails.
- Off until you enable it in Settings → Extensions, then turn it on in its own dialog. It runs only while Wayfare is open.
- Setup to copy for Claude Code, Codex, Gemini CLI and VS Code. Any other agent works if it reaches an MCP server over HTTP. An agent that can only start a command cannot use it.
- Only programs on the same computer can connect, each with a key. Three keys at most.
- Agents send only to the servers you allow, at most 5,000 requests an hour. Protected environments are refused.
- Agents are not shown Secret values. Do not say that they can never get one: a script could disguise it.
- The newest 200 changes to saved work can be undone. What a request did on a server cannot.
- The console marks each request as sent by you or by the agent, by name.
- What an agent reads can go to the company that runs it. The site must say so (it does in the FAQ).
- Guides in the app repo: `docs/mcp.md` and `docs/agent-safety.md`.

## Console

- Every request as it really went over the wire, redirects included, with the full headers.
- Script logs at each level, test counts and failures.
- Filter by requests, logs or errors, and search the text.
- It stays in memory only and is never written to disk.

## Import and export

- Import from Postman collections and environments, OpenAPI 3, Bruno and cURL.
- Export to Postman Collection v2.1 or Wayfare's own JSON.
- Paste a cURL command to open it as a request, or copy any request as cURL.
- Drag and drop a file onto the import dialog.
- Imported files are treated as untrusted: they can't read files from your disk or bring in hidden secrets.

## Privacy and security

- Local-first: no account, no cloud and no sign-up.
- Typed tokens, passwords and keys are never written to a request's file or to history. Saving the request keeps them encrypted in a separate file.
- Files are kept in a `wayfare` folder: `~/Library/Application Support/wayfare` on macOS, `%AppData%/wayfare` on Windows, `~/.config/wayfare` on Linux.
- Environment values marked as Secret are encrypted there. The others are plain text. The site must say so (it does in the FAQ).
- The encryption key is in the same folder: it protects a file that is shared alone, not the whole folder.
- The app has a privacy policy: `docs/privacy.md` in the app repo. It does not cover the website.
- Response bodies are shown as text and never run as code.
- Open source under GPL-3.0.

## Made for keyboards and fast work

- A command palette (⌘K / Ctrl K), in the top bar's search, that finds requests and tabs and runs commands.
- A shortcut for nearly everything, all listed in Settings, with a search.
- A dense, focused layout with a native-feeling window on each system.
- Built in Go, so it's small and starts quickly. It uses the system's own webview instead of bundling a browser.
- The 1.1.1 download is about 11 MB on macOS and as an `.rpm`, and 10 MB on Windows and as a `.deb`. The AppImage is 86 MB.
- On a Mac that is over 19 times smaller than Postman's download (212 MB on 2026-12-26).
- Opens faster and uses less memory than Postman and Bruno, on the Mac it was measured on. See "Measured" below.

### Measured

Medians of 5 launches each, in rotated order, on 2026-12-29. The range is in brackets.

| | Wayfare 1.1.1 | Bruno 4.4.0 | Postman 12.42.3 |
|---|---|---|---|
| First window | 0.49 s (0.46–0.68) | 2.11 s (1.69–2.22) | 0.88 s (0.70–1.18) |
| Content on screen | 0.75 s (0.72–0.95) | 2.54 s (2.08–2.71) | 3.28 s (2.63–3.57) |
| Memory, 20 s after launch | 151 MB (147–167) | 464 MB (455–481) | 772 MB (758–814) |

- An M1 Mac with 8 GB of memory, macOS 27.4 beta, on battery. Repeat launches, not the first one after a restart.
- The Wayfare QA collection (59 requests) in all three, with the same request open. Wayfare and Bruno had clean profiles. Postman was signed in, with three other collections in its workspace.
- "Content on screen" is when 90% of the text, icons and lines are in place. Memory is the physical footprint of all of an app's processes, the system webview's included.
- Say "opens faster", and give the setup and date with any figure. Sending requests and showing responses were not measured, nor were Windows and Linux.
- Measure again with each release.

## Make it yours

- Dark and light, or follow the system, in Wayfare's own colours.
- More themes to install from Settings → Extensions, one of them inspired by JetBrains IDEs. Name only Wayfare's and that one on the site. (The app calls it PyCharm, and also lists Apple Music and Spotify ones.)
- Install a theme from a file, or make one: `docs/themes.md` in the app repo.
- The website has a theme creator (`/theme-creator/`): pick the 13 colours a theme needs, and optional ones such as those of the methods, see them in a preview of the app, and download the theme file to install.
- Animations can be turned off.

## Extensions

- Themes and tools are installed, updated and removed in Settings → Extensions.
- Available now: themes, the command line tool and the MCP server. The MCP server is built in, so it is enabled and disabled instead of installed.
- The mock server is coming soon.

## Platforms

- macOS 12+ on Apple silicon, Windows 10/11, and Linux (`.deb` for Ubuntu 24.04+ or Debian 13+, `.rpm` for Fedora, and AppImage).
- Windows needs the WebView2 runtime, which Windows 11 includes.

- The builds are not signed, stable ones included.

## Updates

- From 1.1, updates from inside the app on macOS, Windows and with the AppImage: Settings → About shows what is new, downloads it when asked and restarts into it. 1.0 cannot update itself. The `.deb` and `.rpm` only say when there is one.
- It looks for a new version on GitHub at start and once a day. This can be turned off in Settings → About.
- Settings → About has a choice of channel: Stable, or Beta to be offered betas too.

## Coming soon

- Load testing.
- Testing MCP servers, with Wayfare as the client. This is not the MCP server for agents, which is out.
- A mock server.
- GraphQL, gRPC and WebSocket requests.
