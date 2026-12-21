# Wayfare: features for the landing site

The source for all product copy. Do not claim anything that is not listed here.

## The pitch, in a line

A fast, private, open-source desktop API client for macOS, Windows and Linux. Your requests, environments and history stay on your computer.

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
- Tabs for open requests, with a prompt before closing unsaved work.
- Rename, move and duplicate requests, folders and collections.
- History of every send for each collection (the newest 200), with secrets stripped out.

## Environments and variables

- Environments shared across every collection, edited in a table or as JSON.
- Secret values stay hidden on screen and are left out of exports.
- Duplicate an environment, and see which one is active at a glance.

## Scripts and tests

- Before scripts and test scripts in JavaScript (the `wa.*` API).
- Postman's `pm.*` scripts run as they are.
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
- Response bodies are shown as text and never run as code.
- Open source under GPL-3.0.

## Made for keyboards and fast work

- A command palette (⌘K / Ctrl K).
- A shortcut for nearly everything, all listed in Settings.
- A dense, focused layout with a native-feeling window on each system.
- Built in Go, so it's small and starts quickly.

## Make it yours

- Dark and light themes, with several colour palettes for each.
- Animations can be turned off.

## Platforms

- macOS 12+ on Apple silicon, Windows 10/11, and Linux (`.deb` for Ubuntu 24.04+ or Debian 13+, `.rpm` for Fedora, and AppImage).
- Windows needs the WebView2 runtime, which Windows 11 includes.

## Not supported

- gRPC and WebSocket requests, and a GraphQL body type.
- Automatic updates.

## Coming soon

- Load testing.
- MCP servers.
