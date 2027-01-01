import { getCollection, getEntry, type CollectionEntry } from 'astro:content';
import { SITE } from '../config';
import { isPublished } from './publish';

export type Post = CollectionEntry<'posts'>;

/** 公開日時を過ぎた記事を新しい順に返す。`npm run dev` では未来の記事も含む。 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection('posts');
  // 予約中の記事も調べる。公開時刻を過ぎてから、初めてビルドが失敗するのを防ぐ。
  for (const { id, data } of posts) {
    if (data.author && !(await getEntry(data.author))) {
      throw new Error(`${id}: author「${data.author.id}」が src/content/members/ にありません`);
    }
  }
  return posts.filter(({ data }) => isPublished(data.pubDate)).sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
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
