import { getCollection } from 'astro:content';
import { SITE } from '../config';
import type { SiteEvent } from './event';
import { getPublishedPosts, isNews } from './posts';
import { isPublished } from './publish';
import { postUrl, withBase } from './url';

const publishedEvents = () =>
  getCollection('events', ({ data }) => isPublished(data.publishedAt, data.draft));

export async function getEvents(): Promise<SiteEvent[]> {
  return (await publishedEvents()).map(({ id, data }) => ({
    id,
    title: data.title,
    category: data.category,
    relationships: data.relationships,
    status: data.status,
    startsAt: data.startsAt.getTime(),
    endsAt: data.endsAt.getTime(),
    location: data.location,
    url: data.url,
  }));
}

export async function getMembers() {
  const members = await getCollection('members', ({ data }) => import.meta.env.DEV || !data.draft);
  return members.sort((a, b) => a.data.order - b.data.order || a.id.localeCompare(b.id));
}

/** 草案(`draft: true`)の法律関係ページは、公開サイトに出さずリンクもしない。 */
export const getLegalPages = () =>
  getCollection('legal', ({ data }) => import.meta.env.DEV || !data.draft);

export interface NewsItem {
  date: Date;
  label: string;
  title: string;
  href: string;
}

/** お知らせ記事とイベントの公開を、新しい順にまとめる。 */
export async function getNews(): Promise<NewsItem[]> {
  const posts = (await getPublishedPosts()).filter(isNews).map(({ id, data }) => ({
    date: data.pubDate,
    label: data.tags.find((tag) => SITE.newsTags.includes(tag)) ?? '',
    title: data.title,
    href: postUrl(id),
  }));
  const events = (await publishedEvents()).map(({ data }) => ({
    date: data.publishedAt,
    label: 'イベント',
    title: data.title,
    href: data.url ?? withBase('/calendar/'),
  }));
  return [...posts, ...events].sort((a, b) => b.date.getTime() - a.date.getTime());
}
