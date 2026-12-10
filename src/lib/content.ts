import { getCollection, getEntry, render, type CollectionEntry } from 'astro:content';
import { locales, path, t, type Key, type Lang } from '../i18n';
import { topics } from '../site';

export type ListKind = 'publications' | 'talks' | 'teaching' | 'media';

/** Where each kind's detail pages live (kept from the old site so links still work). */
export const detailBase: Record<ListKind, string> = {
  publications: '/publication/',
  talks: '/talks/',
  teaching: '/teaching/',
  media: '/media/',
};

/** URL slug: the last part of the entry's permalink, or its file name. */
export function slugOf(entry: { id: string; data: { permalink?: string } }): string {
  const p = entry.data.permalink?.replace(/\/+$/, '');
  return p ? p.slice(p.lastIndexOf('/') + 1) : entry.id;
}

export function detailHref(lang: Lang, kind: ListKind, entry: { id: string; data: { permalink?: string } }) {
  return path(lang, `${detailBase[kind]}${slugOf(entry)}/`);
}

export async function sorted<K extends ListKind>(kind: K): Promise<CollectionEntry<K>[]> {
  const items = (await getCollection(kind)) as CollectionEntry<K>[];
  return items.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

/** Dates on the 1st of a month are month-only in the sources, so show them as "Okt. 2026". */
// Dates read as month and year ("September 2026"); the day is never shown. A date on 1 or 2 January stands in
// for "some time that year" (2 January only orders two items in the same year), so it shows the year alone.
export function formatDate(date: Date, lang: Lang): string {
  const yearOnly = date.getUTCMonth() === 0 && date.getUTCDate() <= 2;
  return new Intl.DateTimeFormat(locales[lang], {
    timeZone: 'UTC',
    year: 'numeric',
    ...(yearOnly ? {} : { month: 'long' }),
  }).format(date);
}

export function isUpcoming(date: Date): boolean {
  const today = new Date();
  today.setUTCHours(0, 0, 0, 0);
  return date.valueOf() >= today.valueOf();
}

export interface NewsItem {
  kind: Key;
  title: string;
  date: Date;
  where?: string;
  href?: string;
  external?: boolean;
  upcoming: boolean;
}

/** Talks, publications, media entries and news files for the home page, newest first: everything still ahead
 * (up to `upcomingLimit`), then the most recent past items (up to `recentLimit`). */
export async function news(lang: Lang, recentLimit = 4, upcomingLimit = 6): Promise<{ upcoming: NewsItem[]; recent: NewsItem[] }> {
  const [pubs, talks, media, extra] = await Promise.all([
    getCollection('publications'),
    getCollection('talks'),
    getCollection('media'),
    getCollection('news'),
  ]);
  const items: NewsItem[] = [
    ...talks.map((e) => ({
      kind: 'kind_talk' as Key,
      title: e.data.title,
      date: e.data.date,
      where: [e.data.location?.split(',')[0], e.data.venue].filter(Boolean)[0],
      href: detailHref(lang, 'talks', e),
      upcoming: isUpcoming(e.data.date),
    })),
    ...pubs.map((e) => ({
      kind: 'kind_publication' as Key,
      title: e.data.title,
      date: e.data.date,
      where: e.data.venue,
      href: detailHref(lang, 'publications', e),
      upcoming: isUpcoming(e.data.date),
    })),
    ...media.map((e) => ({
      kind: 'kind_media' as Key,
      title: e.data.title,
      date: e.data.date,
      where: e.data.venue,
      href: detailHref(lang, 'media', e),
      upcoming: isUpcoming(e.data.date),
    })),
    ...extra.map((e) => ({
      kind: 'kind_news' as Key,
      title: e.data.title,
      date: e.data.date,
      href: e.data.link,
      external: !!e.data.link && /^https?:/.test(e.data.link),
      upcoming: isUpcoming(e.data.date),
    })),
  ];
  // Reverse chronological throughout: the furthest-ahead item first, down to the most recent past one.
  items.sort((a, b) => b.date.valueOf() - a.date.valueOf());
  return {
    upcoming: items.filter((i) => i.upcoming).slice(-upcomingLimit),
    recent: items.filter((i) => !i.upcoming).slice(0, recentLimit),
  };
}

export async function page(lang: Lang, name: 'home' | 'about' | 'research' | 'cv') {
  const entry = await getEntry('pages', `${lang}/${name}`);
  if (!entry) throw new Error(`Missing src/content/pages/${lang}/${name}.md`);
  return entry;
}

/** Links for the four topic tabs, pointing at the matching heading on the research page. */
export async function topicLinks(lang: Lang) {
  const { headings } = await render(await page(lang, 'research'));
  return topics.map((topic) => {
    const h = headings.find((x) => x.depth === 2 && x.text.startsWith(topic.section[lang]));
    return {
      label: topic.label[lang],
      sub: topic.sub[lang],
      href: path(lang, `/research/${h ? `#${h.slug}` : ''}`),
    };
  });
}

export { t };
