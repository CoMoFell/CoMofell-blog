<script setup lang="ts">
import { SITE } from '../config';
import { withBase } from '../lib/url';

const links = [
  { href: withBase('/tags/'), label: 'タグ' },
  { href: withBase('/search/'), label: '検索' },
  { href: withBase('/rss.xml'), label: 'RSS' },
];
</script>

<template>
  <header class="site-header">
    <a class="site-title" :href="withBase('/')">{{ SITE.title }}</a>
    <nav aria-label="メイン">
      <a v-for="link in links" :key="link.href" :href="link.href">{{ link.label }}</a>
    </nav>
  </header>
</template>

<style scoped>
.site-header {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem 1.5rem;
  width: min(100% - 2.5rem, var(--content-width));
  margin-inline: auto;
  padding-block: 1.25rem;
}
.site-title {
  color: var(--text);
  font-size: 1.125rem;
  font-weight: 700;
  text-decoration: none;
}
nav {
  display: flex;
  gap: 1.25rem;
}
nav a {
  color: var(--text-muted);
  font-size: 0.9375rem;
  text-decoration: none;
}
nav a:hover {
  color: var(--accent);
}
</style>
