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
          const response = await fetch(raw + file, { signal: AbortSignal.timeout(15_000) });
          if (!response.ok) throw new Error(`status ${response.status}`);
          const text = await response.text();
          const data = await parseData({ id, data: doc });
          if (!file.endsWith('.md')) return { id, data, rendered: { html: textToHtml(text) } };
          const rendered = await renderMarkdown(text);
          return { id, data, rendered: { ...rendered, html: fixLinks(rendered.html, file) } };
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
