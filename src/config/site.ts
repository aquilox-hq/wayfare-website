const repo = 'https://github.com/aquilox-hq/wayfare';
const releases = `${repo}/releases`;
// Always the newest stable release: GitHub leaves pre-releases out of this address.
const download = `${releases}/latest`;
const cliGuide = `${repo}/blob/HEAD/docs/cli.md`;

// GitHub has no "latest beta" address: update `beta` with each one.
const beta = { label: '1.1 beta', href: `${releases}/tag/v1.1.0-beta.1` };

export const site = {
  name: 'Wayfare',
  title: 'Wayfare: a private, open-source desktop API client',
  tagline: 'The open-source API client that stays on your own computer.',
  description:
    'A fast, private, open-source desktop API client for macOS, Windows and Linux. Your requests, environments and history stay on your computer.',
  author: 'Amit Chaudhary',
  repo,
  releases,
  download,
  beta,
  cliGuide,
  company: { name: 'Aquilox', href: 'https://aquilox.com' },
  ogImage: {
    path: '/og.png',
    alt: 'Wayfare: a private, open-source desktop API client for macOS, Windows and Linux',
  },
};

export const nav = [
  { label: 'Features', href: '#features' },
  { label: 'Test runner', href: '#test-runner' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Your data', href: '#your-data' },
  { label: 'Download', href: download },
];

export const footerColumns = [
  {
    title: 'Product',
    links: [...nav.slice(0, 3), { label: 'Download', href: download }],
  },
  {
    title: 'Project',
    links: [
      { label: 'Source code', href: repo },
      { label: 'Releases', href: releases },
      { label: beta.label, href: beta.href },
      { label: 'Command line guide', href: cliGuide },
      { label: 'License', href: `${repo}/blob/HEAD/LICENSE` },
      { label: 'Report a bug', href: `${repo}/issues/new/choose` },
    ],
  },
];
