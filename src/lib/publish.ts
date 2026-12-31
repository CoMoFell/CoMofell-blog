/** ビルド時刻。ビルド中に公開時刻をまたいでも、全ページで同じ判定になるよう固定する。 */
export const builtAt = Date.now();

/** `npm run dev` では、公開前の内容も表示する。 */
export const isPublished = (publishedAt: Date, draft = false) =>
  import.meta.env.DEV || (!draft && publishedAt.getTime() <= builtAt);
