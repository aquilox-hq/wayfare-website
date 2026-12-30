import { defineCollection } from 'astro:content';
import { glob, type Loader } from 'astro/loaders';
import { z } from 'astro/zod';
import { docs, docsRepo, wikiSections } from '@/data/docs';

const raw = `https://raw.githubusercontent.com/${docsRepo}/HEAD/`;
const blob = `https://github.com/${docsRepo}/blob/HEAD/`;

/** Points links between the documents at this site, and links to any other file of the app repo at GitHub. */
function fixLinks(html: string, file: string) {
  return html.replace(/(<a\s[^>]*?href=")([^"#][^"]*)"/g, (_, start: string, href: string) => {
    const url = new URL(href, blob + file);
    const page = docs.find((doc) => blob + doc.file === url.origin + url.pathname);
    return `${start}${page ? `/wiki/${page.id}/${url.hash}` : url.href}"`;
  });
}

async function fetchFile(url: string) {
  const response = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  if (!response.ok) throw new Error(`status ${response.status} for ${url}`);
  return response;
}

/** Puts the pictures of the app repo into the page itself, as their paths lead nowhere on this site. They are small icons. */
async function embedImages(html: string, file: string) {
  const image = /(<img\s[^>]*?src=")([^"]+)"/g;
  const sources = new Set([...html.matchAll(image)].map(([, , src]) => src).filter((src) => !/^(https?:|data:)/.test(src)));
  const embedded = new Map(
    await Promise.all(
      [...sources].map(async (src) => {
        const response = await fetchFile(new URL(src, raw + file).href);
        const type = response.headers.get('content-type');
        if (!type?.startsWith('image/')) throw new Error(`${src} is not a picture, but ${type}`);
        const bytes = Array.from(new Uint8Array(await response.arrayBuffer()), (byte) => String.fromCharCode(byte));
        return [src, `data:${type};base64,${btoa(bytes.join(''))}`] as const;
      }),
    ),
  );
  return html.replace(image, (_, start: string, src: string) => `${start}${embedded.get(src) ?? src}"`);
}

/** Keeps a plain text file as it is, with one element for each paragraph. */
function textToHtml(text: string) {
  const escaped = text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
  return escaped
    .split(/\n\s*?\n/)
    .filter((block) => block.trim())
    .map((block) => `<p class="plain">${block.replace(/^\n+|\s+$/g, '')}</p>`)
    .join('\n');
}

/** Fetches the documents when the dev server starts and at each build. */
const appRepo: Loader = {
  name: 'app-repo',
  async load({ store, logger, parseData, renderMarkdown }) {
    const pages = await Promise.all(
      docs.map(async ({ id, ...doc }) => {
        const { file } = doc;
        try {
          const text = await (await fetchFile(raw + file)).text();
          const data = await parseData({ id, data: doc });
          if (!file.endsWith('.md')) return { id, data, rendered: { html: textToHtml(text) } };
          const rendered = await renderMarkdown(text);
          return { id, data, rendered: { ...rendered, html: await embedImages(fixLinks(rendered.html, file), file) } };
        } catch (error) {
          // A build must not publish an old or missing page. The dev server can work offline with the last copy.
          if (import.meta.env.PROD) throw new Error(`Could not load ${raw}${file}`, { cause: error });
          logger.warn(`Could not load ${file} (${error}). ${store.has(id) ? 'Using the last copy.' : 'Its page is missing.'}`);
          return store.get(id);
        }
      }),
    );
    store.clear();
    for (const page of pages) if (page) store.set(page);
  },
};

const page = z.object({
  title: z.string(),
  searchTitle: z.string().optional(),
  description: z.string(),
  section: z.enum(wikiSections),
  order: z.number(),
});

// Both are pages of the wiki: src/data/wiki.ts puts them together.
export const collections = {
  wiki: defineCollection({ loader: glob({ base: './src/content/wiki', pattern: '*.md' }), schema: page }),
  docs: defineCollection({ loader: appRepo, schema: page.extend({ file: z.string() }) }),
};
