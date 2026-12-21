// Overview comparison on the main page.
// Postman and Bruno cells were checked on 2026-12-22. Their products change often: check them again before each
// release of the site, and update the date in the section.
//   Postman: https://learning.postman.com/docs/getting-started/basics/using-scratch-pad/
//            https://support.postman.com/hc/en-us/articles/115003356485-Can-I-use-Postman-locally
//            https://blog.postman.com/collaborating-on-apis-with-postman-team-workspaces-and-native-git/
//   Bruno:   https://www.usebruno.com/
//            https://docs.usebruno.com/opencollection-yaml/overview
//            https://docs.usebruno.com/get-started/import-export-data/postman-migration
//            https://docs.usebruno.com/license-overview.md

export const tools = ['Wayfare', 'Postman', 'Bruno'] as const;

export const comparison: { label: string; cells: [string, string, string] }[] = [
  { label: 'Account needed', cells: ['No', 'For collections and environments', 'No'] },
  {
    label: 'Where your work is kept',
    cells: [
      'YAML files on your computer',
      "Postman's cloud, or a local folder with Native Git (sign-in needed)",
      'Files on your computer',
    ],
  },
  { label: 'Open source', cells: ['Yes, GPL-3.0', 'No', 'Core app, MIT'] },
  {
    label: 'Postman pm.* scripts',
    cells: ['Most run as they are', 'Yes', 'Common calls translated on import'],
  },
  { label: 'GraphQL, gRPC, WebSocket', cells: ['Planned', 'Yes', 'Yes'] },
];
