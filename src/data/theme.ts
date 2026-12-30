/** The colours that a theme of the app must set, with the values of Wayfare's own two themes. From docs/themes.md in the app repo. */
export const themeColours = [
  { name: 'ground', label: 'Background', dark: '#131211', light: '#faf8f5' },
  { name: 'surface', label: 'Sidebar', dark: '#181715', light: '#f3f0eb' },
  { name: 'raised', label: 'Menus', dark: '#1c1a18', light: '#ffffff' },
  { name: 'selected', label: 'Selected row', dark: '#262523', light: '#ebe6de' },
  { name: 'border', label: 'Borders', dark: '#26231f', light: '#e3ddd4' },
  { name: 'text', label: 'Text', dark: '#c9c3bb', light: '#47423c' },
  { name: 'text-muted', label: 'Quieter text', dark: '#a59d93', light: '#6b635a' },
  { name: 'accent', label: 'Accent', dark: '#cc7744', light: '#a65526' },
  { name: 'accent-ink', label: 'Text on accent', dark: '#231003', light: '#fffaf3' },
  { name: 'success', label: 'Success', dark: '#7cc98f', light: '#237a43' },
  { name: 'warning', label: 'Warning', dark: '#f08a5d', light: '#b8501c' },
  { name: 'danger', label: 'Danger', dark: '#ee6f6f', light: '#b3261e' },
  { name: 'info', label: 'Info', dark: '#7eb6f2', light: '#2f6fb3' },
];

export type Mode = 'dark' | 'light';
export type Colours = Record<string, string>;

/**
 * The colours that a theme may leave out. The app then makes them from another colour, some with a share of a second one
 * mixed in, or uses its own. Left out here: those that the preview can't show, and method-options, which 1.1.1 doesn't know.
 */
export const optionalColours: {
  title: string;
  colours: { name: string; label: string; from?: string; mix?: [colour: string, share: number]; dark?: string; light?: string }[];
}[] = [
  {
    title: 'Window',
    colours: [
      { name: 'pane', label: 'Request side', from: 'ground' },
      { name: 'well', label: 'Response side', from: 'ground' },
      { name: 'field', label: 'Text fields', from: 'ground' },
      { name: 'field-soft', label: 'Search field', from: 'field' },
      { name: 'border-strong', label: 'Field borders', from: 'border', mix: ['text', 0.14] },
      { name: 'text-faint', label: 'Faint text', from: 'text-muted', mix: ['ground', 0.3] },
      { name: 'accent-wash', label: 'Behind variables', from: 'ground', mix: ['accent', 0.13] },
    ],
  },
  {
    title: 'Methods',
    colours: [
      { name: 'method-get', label: 'GET', dark: '#2ee06f', light: '#047a2e' },
      { name: 'method-post', label: 'POST', dark: '#3d9dff', light: '#0560d6' },
      { name: 'method-put', label: 'PUT', dark: '#ffb000', light: '#955500' },
      { name: 'method-patch', label: 'PATCH', dark: '#b47aff', light: '#7a1fe0' },
      { name: 'method-delete', label: 'DELETE', dark: '#ff4d4f', light: '#c90a0a' },
    ],
  },
  {
    title: 'Timing',
    colours: [
      { name: 'timing-dns', label: 'DNS', dark: '#4fb8ab', light: '#12796d' },
      { name: 'timing-tcp', label: 'TCP', dark: '#e0985a', light: '#b4641c' },
      { name: 'timing-tls', label: 'TLS', dark: '#b394e8', light: '#7650b8' },
      { name: 'timing-waiting', label: 'Waiting', dark: '#6fc383', light: '#2e8a4e' },
      { name: 'timing-download', label: 'Download', dark: '#6ca9ee', light: '#2f6fb3' },
    ],
  },
];

function mixed(colour: string, other: string, share: number) {
  const channel = (start: number) => {
    const [a, b] = [colour, other].map((hex) => parseInt(hex.slice(start, start + 2), 16));
    return Math.round(a * (1 - share) + b * share)
      .toString(16)
      .padStart(2, '0');
  };
  return `#${channel(1)}${channel(3)}${channel(5)}`;
}

/** Every colour of a theme: the changed ones, and what the app shows for the rest. */
export function allColours(mode: Mode, changed: Colours = {}): Colours {
  const all: Colours = {};
  for (const { name, ...own } of themeColours) all[name] = changed[name] ?? own[mode];
  for (const { name, from, mix, ...own } of optionalColours.flatMap(({ colours }) => colours)) {
    const base = from ? all[from] : own[mode]!;
    all[name] = changed[name] ?? (mix ? mixed(base, all[mix[0]], mix[1]) : base);
  }
  return all;
}
