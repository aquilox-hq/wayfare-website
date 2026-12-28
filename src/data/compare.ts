// Overview comparison on the main page.
// Postman and Bruno cells were checked on 2026-12-22, the ones on builds, size, command line and extensions on 2026-12-26,
// the ones on MCP on 2026-12-29. Their products
// change often: check them again before each release of the site, and update the date in the section.
//   Postman: https://learning.postman.com/docs/getting-started/basics/using-scratch-pad/
//            https://support.postman.com/hc/en-us/articles/115003356485-Can-I-use-Postman-locally
//            https://blog.postman.com/collaborating-on-apis-with-postman-team-workspaces-and-native-git/
//            https://learning.postman.com/docs/use/native-git/setup
//            https://learning.postman.com/docs/getting-started/installation/settings/add-ons
//            https://learning.postman.com/docs/postman-cli/postman-cli-installation
//            https://learning.postman.com/docs/developer/postman-api/postman-mcp-server/overview/
//            https://www.postman.com/downloads/ (Electron: its framework is inside the app)
//   Bruno:   https://www.usebruno.com/
//            https://docs.usebruno.com/opencollection-yaml/overview
//            https://docs.usebruno.com/get-started/import-export-data/postman-migration
//            https://docs.usebruno.com/license-overview.md
//            https://docs.usebruno.com/bru-cli/quick-start
//            https://docs.usebruno.com/ai/mcp/overview.md and /ai/mcp/setup.md
//            https://github.com/usebruno/bruno/releases
//            https://github.com/usebruno/bruno/blob/main/packages/bruno-electron/package.json
//            https://docs.usebruno.com/vs-code-extension/overview
//            https://github.com/usebruno/bruno/issues/1529 (plugins: asked for, still open)

export const tools = ['Wayfare', 'Postman', 'Bruno'] as const;

/** `mark` puts a tick or a cross before the text, or shows the text as a label for something that isn't finished. */
export interface Cell {
  text: string;
  mark?: 'yes' | 'no' | 'soon';
}

/** `edge` tints a row where Wayfare is clearly ahead of Postman, Bruno or both. */
export const comparison: { label: string; edge?: boolean; cells: [Cell, Cell, Cell] }[] = [
  {
    label: 'Works without an account',
    edge: true,
    cells: [
      { text: 'Yes', mark: 'yes' },
      { text: 'Not for collections and environments', mark: 'no' },
      { text: 'Yes', mark: 'yes' },
    ],
  },
  {
    label: 'Open source',
    edge: true,
    cells: [
      { text: 'Yes, GPL-3.0', mark: 'yes' },
      { text: 'No', mark: 'no' },
      { text: 'Core app, MIT', mark: 'yes' },
    ],
  },
  {
    label: 'Where your work is kept',
    cells: [
      { text: 'YAML files on your computer' },
      { text: "Postman's cloud, or a local folder with Native Git" },
      { text: 'Files on your computer' },
    ],
  },
  {
    label: 'Postman pm.* scripts',
    edge: true,
    cells: [
      { text: 'Most run as they are', mark: 'yes' },
      { text: 'Yes', mark: 'yes' },
      { text: 'Common calls translated on import', mark: 'yes' },
    ],
  },
  {
    // Sizes are the .zip for Apple silicon: Wayfare 1.1.1, Postman (latest on 2026-12-26) and Bruno 4.4.0.
    label: 'Built with, and Mac download',
    edge: true,
    cells: [{ text: 'Go, about 11 MB' }, { text: 'Electron, about 210 MB' }, { text: 'Electron, about 175 MB' }],
  },
  {
    label: 'Command line tool',
    edge: true,
    cells: [
      { text: 'One small file, nothing else to install', mark: 'yes' },
      { text: 'Installs from the app, npm or a script', mark: 'yes' },
      { text: 'Installs with npm, needs Node.js', mark: 'yes' },
    ],
  },
  {
    label: 'MCP server for AI agents',
    edge: true,
    cells: [
      { text: 'Built in, nothing else to install', mark: 'yes' },
      { text: 'Yes, needs a Postman account', mark: 'yes' },
      { text: 'Separate npm package, needs Node.js', mark: 'yes' },
    ],
  },
  {
    label: 'Extensions',
    edge: true,
    cells: [
      { text: 'Yes', mark: 'yes' },
      { text: 'Yes, as add-ons', mark: 'yes' },
      { text: 'Only for VS Code', mark: 'no' },
    ],
  },
  {
    label: 'GraphQL, gRPC, WebSocket',
    cells: [{ text: 'Planned', mark: 'soon' }, { text: 'Yes', mark: 'yes' }, { text: 'Yes', mark: 'yes' }],
  },
];

/** Medians of 5 on an M1 Mac, 2026-12-29. The method is in docs/features.md, "Measured". `live` fills the bars in real time, so its values are in seconds. */
export const benchmarks = [
  {
    title: 'Opens 4x faster than Postman',
    label: 'From launch until its content shows',
    unit: 's',
    live: true,
    values: [
      { name: 'Wayfare', value: 0.8 },
      { name: 'Bruno', value: 2.5 },
      { name: 'Postman', value: 3.3 },
    ],
  },
  {
    title: "A fifth of Postman's memory",
    label: 'In use 20 seconds after launch',
    unit: 'MB',
    live: false,
    values: [
      { name: 'Wayfare', value: 150 },
      { name: 'Bruno', value: 465 },
      { name: 'Postman', value: 770 },
    ],
  },
];
