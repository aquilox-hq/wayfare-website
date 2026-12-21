export const goPoints = [
  { icon: 'bolt', title: 'Compiled, not interpreted', text: "Wayfare's core is compiled Go, so sending a request and reading the response runs as native code." },
  { icon: 'layers', title: 'Built for doing many things at once', text: 'Goroutines make concurrent work cheap, a good fit for the load testing on the roadmap.' },
  { icon: 'window', title: 'A native window, from your own system', text: "Wails v3 draws the interface with your system's own webview instead of bundling one. Requests go out from the app itself, so there is no CORS in the way." },
  { icon: 'grid', title: 'One codebase, three systems', text: 'macOS 12+ on Apple silicon, Windows 10/11, and Linux as .deb, .rpm and AppImage. A version tag builds all three.' },
] as const;

export const details = [
  { title: 'Sign in your way', text: 'Bearer token, Basic auth, an API key in a header or the query, or OAuth 2.0 client credentials, fetched and refreshed for you. A folder or collection can set the sign-in, and its requests inherit it.' },
  { title: 'Big responses, handled', text: 'Bodies up to 200 MB show their first part at once while the rest loads. JSON is indented and coloured, filtered with JSONPath, and searchable. Preview images, PDFs and HTML (in a locked sandbox), or open a hex view.' },
  { title: 'A console for what really happened', text: 'Every request as it went over the wire, redirects and full headers included, plus script logs and test counts. Filter and search it. It stays in memory only and is never written to disk.' },
  { title: 'Settings that matter', text: 'Redirects, retries, connection reuse, cookies, timeout and TLS verification, per request. Save the whole response body to a file whenever you need it.' },
  { title: 'Private by default', text: "Typed tokens and passwords are never written to saved files or history. Response bodies are shown as text and never run as code. Imported files are untrusted and can't read your disk or bring in hidden secrets." },
  { title: 'Make it yours', text: 'Dark and light themes, each with several colour palettes. Animations can be turned off. A dense, focused layout with a native-feeling window on each system.' },
];

export const roadmap = [
  { icon: 'chart', title: 'Load testing', text: 'Put load on an endpoint from the same window where you build and check the request.' },
  { icon: 'server', title: 'MCP client', text: 'Connect to MCP servers and try their tools next to your ordinary requests.' },
] as const;
