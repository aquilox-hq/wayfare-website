// The wiki pages whose text is in the app repo. It is fetched from there: see src/content.config.ts.
// The other pages are the Markdown files in src/content/wiki/.
export const docsRepo = 'aquilox-hq/wayfare';

/** The sections of the wiki, in the order of its sidebar. */
export const wikiSections = ['Get started', 'Everyday use', 'Automation and agents', 'Your data'] as const;

type Doc = {
  /** The page's address, under /wiki/. */
  id: string;
  /** The path in the app repo. */
  file: string;
  title: string;
  /** The title for search engines and the browser's tab, where `title` says too little on its own. */
  searchTitle?: string;
  description: string;
  section: (typeof wikiSections)[number];
  /** The place in its section, among the pages of src/content/wiki/ too. */
  order: number;
};

export const docs: Doc[] = [
  {
    id: 'scripts',
    file: 'docs/scripts.md',
    title: 'Write scripts',
    searchTitle: 'Write API tests and scripts in JavaScript',
    description: 'Test responses, pass values between requests and prepare a request, by example.',
    section: 'Everyday use',
    order: 2,
  },
  {
    id: 'themes',
    file: 'docs/themes.md',
    title: 'Themes',
    searchTitle: 'Install and make themes',
    description: 'Install a theme, make your own, or add one to the catalogue.',
    section: 'Everyday use',
    order: 4,
  },
  {
    id: 'cli',
    file: 'docs/cli.md',
    title: 'Command line guide',
    searchTitle: 'Run API tests from the command line and CI',
    description: 'Run a collection from a terminal or a CI pipeline with wayfare-cli.',
    section: 'Automation and agents',
    order: 1,
  },
  {
    id: 'mcp',
    file: 'docs/mcp.md',
    title: 'AI agent guide',
    searchTitle: 'Set up the MCP server for AI agents',
    description: "Set up an AI agent to work in Wayfare through the app's MCP server.",
    section: 'Automation and agents',
    order: 2,
  },
  {
    id: 'agent-safety',
    file: 'docs/agent-safety.md',
    title: 'Agent safety',
    searchTitle: 'AI agent safety: limits and risks',
    description: 'What an AI agent can and cannot do in Wayfare, and what Wayfare cannot prevent.',
    section: 'Automation and agents',
    order: 3,
  },
  {
    id: 'privacy',
    file: 'docs/privacy.md',
    title: 'App privacy policy',
    description: 'What the app and its command line tool keep, what they send, and to whom.',
    section: 'Your data',
    order: 3,
  },
  {
    id: 'license',
    file: 'LICENSE',
    title: 'License',
    searchTitle: 'Wayfare license: GPL-3.0',
    description: 'Wayfare is free and open source under the GNU General Public License, version 3.',
    section: 'Your data',
    order: 4,
  },
];
