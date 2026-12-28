import { getCollection } from 'astro:content';
import { docsRepo, wikiSections } from './docs';
import { site } from '@/config/site';

/** Every page of the wiki, in the order of the sidebar. */
export async function getWikiPages() {
  const local = (await getCollection('wiki')).map((entry) => ({
    entry,
    ...entry.data,
    // The text of these pages starts below the title.
    ownTitle: false,
    source: { label: 'Edit this page on GitHub', href: `${site.websiteRepo}/edit/main/${entry.filePath}` },
  }));
  const fetched = (await getCollection('docs')).map((entry) => ({
    entry,
    ...entry.data,
    ownTitle: entry.data.file.endsWith('.md'),
    source: { label: 'View this page on GitHub', href: `https://github.com/${docsRepo}/blob/HEAD/${entry.data.file}` },
  }));
  return [...local, ...fetched]
    .map((page) => ({ ...page, href: `/wiki/${page.entry.id}/` }))
    .sort((a, b) => wikiSections.indexOf(a.section) - wikiSections.indexOf(b.section) || a.order - b.order);
}

/** The pages of each section. */
export async function getWikiSections() {
  const pages = await getWikiPages();
  return wikiSections.map((title) => ({ title, pages: pages.filter(({ section }) => section === title) }));
}
