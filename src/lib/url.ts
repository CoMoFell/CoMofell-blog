const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const isExternal = (href: string) => /^https?:/.test(href);

/** サイト内のパスに公開先のベースパスを付ける。外部URLはそのまま返す。 */
export const withBase = (href: string) => (isExternal(href) ? href : `${base}${href}`);

/** `withBase` の逆。例: `/CoMofell-blog/tags/` → `/tags/` */
export const withoutBase = (pathname: string) => pathname.slice(base.length) || '/';

export const postUrl = (id: string) => withBase(`/posts/${id}/`);
export const tagUrl = (tag: string) => withBase(`/tags/${encodeURIComponent(tag)}/`);
