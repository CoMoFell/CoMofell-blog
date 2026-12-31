<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { withBase } from '../lib/url';

interface SearchResult {
  url: string;
  excerpt: string;
  meta: { title?: string };
}
interface Pagefind {
  debouncedSearch(query: string): Promise<{ results: { data(): Promise<SearchResult> }[] } | null>;
}

const MAX_RESULTS = 20;

const query = ref('');
const results = ref<SearchResult[]>([]);
const message = ref('');
let pagefind: Promise<Pagefind> | undefined;

// 検索データはビルド後に作られるため、実行時に読み込む。
const loadPagefind = () => {
  const path = withBase('/pagefind/pagefind.js');
  return (pagefind ??= import(/* @vite-ignore */ path));
};

watch(query, async (value) => {
  const term = value.trim();
  history.replaceState(null, '', term ? `?q=${encodeURIComponent(term)}` : location.pathname);
  if (!term) {
    results.value = [];
    message.value = '';
    return;
  }
  try {
    const search = await (await loadPagefind()).debouncedSearch(term);
    if (!search) return; // 続けて入力されたため、この検索は不要になった。
    const found = await Promise.all(search.results.slice(0, MAX_RESULTS).map((r) => r.data()));
    if (query.value.trim() !== term) return;
    results.value = found;
    message.value = found.length
      ? `${search.results.length}件見つかりました`
      : `「${term}」に一致する記事はありません`;
  } catch (error) {
    console.error(error);
    pagefind = undefined;
    results.value = [];
    message.value = '検索を読み込めませんでした。時間をおいてお試しください。';
  }
});

onMounted(() => {
  query.value = new URLSearchParams(location.search).get('q') ?? '';
});
</script>

<template>
  <form role="search" @submit.prevent>
    <label for="search-input">キーワード</label>
    <input id="search-input" v-model="query" type="search" autocomplete="off" />
  </form>
  <p role="status">{{ message }}</p>
  <ol v-if="results.length">
    <li v-for="result in results" :key="result.url">
      <a :href="result.url">{{ result.meta.title }}</a>
      <!-- 抜粋はPagefindがエスケープ済みで、<mark>だけを含む -->
      <p v-html="result.excerpt"></p>
    </li>
  </ol>
</template>

<style scoped>
label {
  display: block;
  margin-bottom: 0.375rem;
  font-size: 0.875rem;
}
input {
  width: 100%;
  padding: 0.75rem 1rem;
  border: 1px solid var(--border-strong);
  border-radius: var(--radius);
  background: var(--surface);
  color: var(--text);
  font: inherit;
}
[role='status'] {
  min-height: 1.8em;
  color: var(--text-muted);
}
ol {
  display: grid;
  gap: 1.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
li a {
  font-size: 1.125rem;
  font-weight: 700;
}
li p {
  margin: 0.25rem 0 0;
  color: var(--text-muted);
}
</style>
