# Wayfare: features for the landing site

The source for all product copy. Do not claim anything that is not listed here.

Checked against 1.1.0-beta.1 on 2026-12-26.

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
- Tabs for open requests, with a prompt before closing unsaved work.
- Rename, move and duplicate requests, folders and collections.
- History of every send for each collection (the newest 200), with secrets stripped out.

## Environments and variables

- Environments shared across every collection, edited in a table or as JSON.
- Secret values stay hidden on screen and are left out of exports.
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
- Test history keeps your last 50 runs.
- Export a run as JSON or JUnit XML for CI.

## Command line

- `wayfare-cli` runs a saved collection, or one folder of it, without the app, in a terminal or a CI pipeline.
- It exits with an error when a request or a test fails.
- Reports as JUnit XML or JSON.
- Takes an environment, single variables, and secrets from the shell's own variables.
- Installed from Settings → Extensions, or downloaded for Linux, macOS (Apple silicon) or Windows. It needs nothing else installed.
- Guide, with GitHub Actions and GitLab examples: `docs/cli.md` in the app repo.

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
- Typed tokens and passwords are never written to saved files or history.
- Files are kept in a `wayfare` folder: `~/Library/Application Support/wayfare` on macOS, `%AppData%/wayfare` on Windows, `~/.config/wayfare` on Linux.
- Environment values are stored there as plain text, API keys included. The site must say so (it does in the FAQ).
- Response bodies are shown as text and never run as code.
- Open source under GPL-3.0.

## Made for keyboards and fast work

- A command palette (⌘K / Ctrl K), in the top bar's search, that finds requests and tabs and runs commands.
- A shortcut for nearly everything, all listed in Settings.
- A dense, focused layout with a native-feeling window on each system.
- Built in Go, so it's small and starts quickly. It uses the system's own webview instead of bundling a browser.
- The 1.0.0 download is about 10 MB on macOS and 9 MB on Windows and as a `.deb` or `.rpm`. The AppImage is 85 MB.
- On a Mac that is over 20 times smaller than Postman's download (212 MB on 2026-12-26).
- TODO: the comparison's headline also says "faster" than Postman. Startup and memory are not measured yet: measure them before publishing.

## Make it yours

- Dark and light themes, or follow the system, in two built-in themes: Wayfare's own, and one inspired by JetBrains IDEs. Name only these two on the site. (The 1.1 beta still has the Apple Music and Spotify ones too, and calls this one PyCharm.)
- Animations can be turned off.

## Extensions

- Extra tools are installed, updated and removed in Settings → Extensions. They are not part of the app until then.
- Available now: the command line tool. MCP and the mock server are coming soon.
- The two themes are built in today. More will be served as extensions, which is coming soon.
- TODO: the "Make it yours" card already says more themes are available as extensions. No release has them yet: publish the site with that release, or say "coming soon" until then.

## Platforms

- macOS 12+ on Apple silicon, Windows 10/11, and Linux (`.deb` for Ubuntu 24.04+ or Debian 13+, `.rpm` for Fedora, and AppImage).
- Windows needs the WebView2 runtime, which Windows 11 includes.

- The builds are not signed, stable ones included.

## New in the 1.1 beta

Label these as such until 1.1.0 is released. Everything else in this file is in 1.0.0 too.

- Updates from inside the app on macOS, Windows and with the AppImage: a button in the status bar downloads a new version when asked and restarts into it. The `.deb` and `.rpm` only say when there is one.
- It looks for a new version on GitHub at start and once a day. This can be turned off in Settings → About.
- Saved requests that were open in tabs open again at the next start. New requests and unsaved changes do not.
- Quitting asks first if unsaved work would be lost.

## Coming soon

- Load testing.
- MCP servers.
- A mock server.
- Themes as extensions.
- GraphQL, gRPC and WebSocket requests.
