const repo = 'https://github.com/amit9838/wayfare';
const releases = `${repo}/releases`;

export const site = {
  name: 'Wayfare',
  title: 'Wayfare: a private, open-source desktop API client',
  tagline: 'Send, test and load-test your APIs in one place, on your own computer.',
  description:
    'A fast, private, open-source desktop API client for macOS, Windows and Linux. Your requests, environments and history stay on your computer.',
  author: 'Amit Chaudhary',
  repo,
  releases,
  // TODO: set `site` in astro.config.mjs once there is a domain, then add canonical and OG image tags.
};

export const nav = [
  { label: 'Features', href: '#features' },
  { label: 'Test runner', href: '#test-runner' },
  { label: 'Roadmap', href: '#roadmap' },
  { label: 'Your data', href: '#your-data' },
  { label: 'Download', href: releases },
];

export const footerColumns = [
  {
    title: 'Product',
    links: [...nav.slice(0, 3), { label: 'Download', href: releases }],
  },
  {
    title: 'Project',
    links: [
      { label: 'Source code', href: repo },
      { label: 'Releases', href: releases },
      { label: 'License', href: `${repo}/blob/HEAD/LICENSE` },
      { label: 'Conventions', href: `${repo}/blob/HEAD/AGENTS.md` },
    ],
  },
  {
    title: 'Built with',
    links: [
      { label: 'Go', href: 'https://go.dev/' },
      { label: 'Wails v3', href: 'https://v3.wails.io/' },
      { label: 'SolidJS', href: 'https://www.solidjs.com/' },
      { label: 'Tailwind CSS', href: 'https://tailwindcss.com/' },
    ],
  },
];
