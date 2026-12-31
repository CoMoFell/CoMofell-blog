import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import vue from '@astrojs/vue';

// 公開URL。独自ドメインへの切り替えは、環境変数 SITE_URL だけで行う。
const siteUrl = new URL(process.env.SITE_URL || 'https://comofell.github.io/CoMofell-blog');

export default defineConfig({
  site: siteUrl.origin,
  base: siteUrl.pathname,
  trailingSlash: 'always',
  integrations: [vue(), sitemap({ filter: (page) => !page.endsWith('/ranking/') })],
  markdown: {
    shikiConfig: { themes: { light: 'github-light', dark: 'github-dark' } },
  },
});
