import { docsRepo } from '@/data/docs';

const repo = `https://github.com/${docsRepo}`;
const releases = `${repo}/releases`;
// Always the newest stable release: GitHub leaves pre-releases out of this address.
const download = `${releases}/latest`;
// Pages of the wiki.
const cliGuide = '/wiki/cli/';
const agentGuide = '/wiki/mcp/';
const agentSafety = '/wiki/agent-safety/';
const privacy = '/wiki/privacy/';
const license = '/wiki/license/';
const themeCreator = '/theme-creator/';

export const site = {
  name: 'Wayfare',
  title: 'Wayfare: open-source API client and Postman alternative',
  tagline: 'The open-source API client for your desktop and your CI.',
  description:
    'A fast, open-source alternative to Postman for macOS, Windows and Linux. No account to create, and your requests are plain files you can keep in git.',
  author: 'Amit Chaudhary',
  repo,
  websiteRepo: 'https://github.com/aquilox-hq/wayfare-website',
  releases,
  download,
  cliGuide,
  agentGuide,
  agentSafety,
  privacy,
  themeCreator,
  company: { name: 'Aquilox', href: 'https://aquilox.com' },
  ogImage: {
    path: '/og.jpg',
    alt: 'Wayfare, an open-source alternative to Postman: its window over a landscape of mountains and hot-air balloons',
  },
};

/** The header's links. */
export const nav = [
  { label: 'Features', href: '/#features' },
  { label: 'Wiki', href: '/wiki/' },
  { label: 'FAQ', href: '/#faq' },
];

export const footerColumns = [
  {
    title: 'Product',
    links: [
      { label: 'Features', href: '/#features' },
      { label: 'Test runner', href: '/#test-runner' },
      { label: 'Theme creator', href: themeCreator },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Download', href: download },
    ],
  },
  {
    title: 'Wiki',
    links: [
      { label: 'Install', href: '/wiki/install/' },
      { label: 'CLI', href: cliGuide },
      { label: 'MCP', href: agentGuide },
      { label: 'Agent safety', href: agentSafety },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Source code', href: repo },
      { label: 'Report a bug', href: `${repo}/issues/new/choose` },
      { label: 'App privacy', href: privacy },
      { label: 'License', href: license },
    ],
  },
];
