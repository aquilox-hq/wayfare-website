export const goPoints = [
  { icon: 'zap', title: 'Compiled, not interpreted', text: 'Sending a request and reading the response runs as native code.' },
  { icon: 'app-window', title: 'No browser in the way', text: "Requests go out from the app itself, so there's no CORS. The window uses your system's own webview instead of bundling one." },
] as const;

export const details = [
  { title: 'Sign in your way', text: 'Bearer token, Basic auth, an API key in a header or the query, or OAuth 2.0 client credentials, fetched and refreshed for you. A folder or collection can set the sign-in, and its requests inherit it.' },
  { title: 'Big responses, handled', text: 'Bodies up to 200 MB. Up to 32 MB shows on screen (8 MB in hex), while search and JSONPath filtering cover the whole body, which you can save to a file. Preview images, PDFs and HTML (in a locked sandbox).' },
  { title: 'A console for what really happened', text: 'Every request as it went over the wire, redirects and full headers included, plus script logs and test counts. Filter and search it. It stays in memory only and is never written to disk.' },
  { title: 'Settings that matter', text: 'Redirects, retries, connection reuse, cookies, timeout and TLS verification, set once for every request.' },
];
