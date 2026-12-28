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

export const site = {
  name: 'Wayfare',
  title: 'Wayfare: a private, open-source desktop API client',
  tagline: 'The open-source API client for your desktop and your CI.',
  description:
    'A fast, private, open-source desktop API client for macOS, Windows and Linux. Your requests are plain files you can read, diff and keep in git.',
  author: 'Amit Chaudhary',
  repo,
  websiteRepo: 'https://github.com/aquilox-hq/wayfare-website',
  releases,
  download,
  cliGuide,
  agentGuide,
  agentSafety,
  privacy,
  company: { name: 'Aquilox', href: 'https://aquilox.com' },
  ogImage: {
    path: '/og.png',
    alt: 'Wayfare: a private, open-source desktop API client for macOS, Windows and Linux',
  },
};

/** The header's links. The footer has the full list. */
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
      { label: 'CLI', href: '/#cli' },
      { label: 'MCP', href: '/#mcp' },
      { label: 'FAQ', href: '/#faq' },
      { label: 'Wiki', href: '/wiki/' },
      { label: 'Download', href: download },
    ],
  },
  {
    title: 'Project',
    links: [
      { label: 'Source code', href: repo },
      { label: 'Releases', href: releases },
      { label: 'Command line guide', href: cliGuide },
      { label: 'AI agent guide', href: agentGuide },
      { label: 'Agent safety', href: agentSafety },
      { label: 'App privacy policy', href: privacy },
      { label: 'License', href: license },
      { label: 'Report a bug', href: `${repo}/issues/new/choose` },
    ],
  },
];
