import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'posts'>;

// ビルド中に公開時刻をまたいでも、全ページで同じ判定になるようにする。
const builtAt = Date.now();

/** 公開日時を過ぎた記事を新しい順に返す。`npm run dev` では未来の記事も含む。 */
export async function getPublishedPosts(): Promise<Post[]> {
  const posts = await getCollection(
    'posts',
    ({ data }) => import.meta.env.DEV || data.pubDate.getTime() <= builtAt,
  );
  return posts.sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime());
}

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
