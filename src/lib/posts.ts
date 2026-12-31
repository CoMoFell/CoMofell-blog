import { getCollection, type CollectionEntry } from 'astro:content';
import { SITE } from '../config';
import { isPublished } from './publish';

export type Post = CollectionEntry<'posts'>;

/** 公開日時を過ぎた記事を新しい順に返す。`npm run dev` では未来の記事も含む。 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts', ({ data }) => isPublished(data.pubDate));
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

/** ロビーの「最新情報」に載せる記事か。対象のタグは `src/data/site.yaml` で決める。 */
export const isNews = (post: Post) => post.data.tags.some((tag) => SITE.newsTags.includes(tag));

/** タグごとの記事。タグ名順。 */
export function groupByTag(posts: Post[]): [tag: string, posts: Post[]][] {
  const groups = new Map<string, Post[]>();
  for (const post of posts) {
    for (const tag of new Set(post.data.tags)) {
      groups.set(tag, [...(groups.get(tag) ?? []), post]);
    }
  }
  return [...groups].sort(([a], [b]) => a.localeCompare(b, 'ja'));
}
