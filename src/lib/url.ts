const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** サイト内のパスに公開先のベースパスを付ける。例: `/tags/` → `/CoMofell-blog/tags/` */
export const withBase = (path: string) => `${base}${path}`;

export const postUrl = (id: string) => withBase(`/posts/${id}/`);
export const tagUrl = (tag: string) => withBase(`/tags/${encodeURIComponent(tag)}/`);
