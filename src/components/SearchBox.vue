<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import { withBase } from '../lib/url';

interface SearchResult {
  url: string;
  excerpt: string;
  meta: { title?: string };
  filters: { type?: string[] };
}
interface Pagefind {
  debouncedSearch(
    query: string,
    options: { filters: { type?: string } },
  ): Promise<{ results: { data(): Promise<SearchResult> }[] } | null>;
}

const MAX_RESULTS = 20;
// 各ページの data-pagefind-filter の値と対応する。
const TYPES = ['blog', 'イベント', 'ページ'];

const query = ref('');
const type = ref('');
const results = ref<SearchResult[]>([]);
const message = ref('');
let pagefind: Promise<Pagefind> | undefined;

// 検索データはビルド後に作られるため、実行時に読み込む。
const loadPagefind = () => {
  const path = withBase('/pagefind/pagefind.js');
  return (pagefind ??= import(/* @vite-ignore */ path));
};

watch([query, type], async ([value, selectedType]) => {
  const term = value.trim();
  const isCurrent = () => query.value.trim() === term && type.value === selectedType;
  history.replaceState(null, '', term ? `?q=${encodeURIComponent(term)}` : location.pathname);
  if (!term) {
    results.value = [];
    message.value = '';
    return;
  }
  try {
    const filters = selectedType ? { type: selectedType } : {};
    const search = await (await loadPagefind()).debouncedSearch(term, { filters });
    if (!search) return; // 続けて入力されたため、この検索は不要になった。
    const found = await Promise.all(search.results.slice(0, MAX_RESULTS).map((r) => r.data()));
    if (!isCurrent()) return;
    results.value = found;
    message.value = found.length
      ? `「${term}」の検索結果：${search.results.length}件`
      : `「${term}」に一致する情報はありません`;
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
    <div class="field"><span class="field__icon" aria-hidden="true"></span><input id="search-input" v-model="query" type="search" autocomplete="off" placeholder="キーワードを入力" /></div>
  </form>
  <div v-if="query.trim()" class="filter" role="group" aria-label="検索対象">
    <button v-for="item in ['', ...TYPES]" :key="item" class="filter__option" type="button" :aria-pressed="type === item" @click="type = item">{{ item || 'すべて' }}</button>
  </div>
  <p class="status" role="status">{{ message }}</p>
  <ol v-if="results.length">
    <li v-for="result in results" :key="result.url">
      <span class="badge">{{ result.filters.type?.[0] ?? 'ページ' }}</span>
      <a :href="result.url">{{ result.meta.title }}</a>
      <!-- 抜粋はPagefindがエスケープ済みで、<mark>だけを含む -->
      <p v-html="result.excerpt"></p>
    </li>
  </ol>
</template>

<style scoped>
form { display: grid; grid-template-columns: 135px minmax(0, 1fr); align-items: center; gap: 24px; }
label { display: flex; align-items: center; gap: 12px; font-size: 20px; font-weight: 800; }
label::before { content: ''; width: 7px; height: 28px; background: var(--green); border-radius: 5px; }
.field { position: relative; }
.field__icon { position: absolute; left: 22px; top: 18px; width: 17px; height: 17px; border: 2px solid var(--text-muted); border-radius: 50%; pointer-events: none; }
.field__icon::after { content: ''; position: absolute; width: 9px; height: 2px; background: var(--text-muted); transform: rotate(45deg); top: 14px; left: 12px; }
input { width: 100%; min-height: 58px; padding: 10px 18px 10px 56px; border: 1px solid var(--border-strong); border-radius: 12px; background: var(--surface); font-size: 18px; }
.status { min-height: 1.8em; margin: 26px 0; font-size: 20px; font-weight: 750; }
ol { display: grid; gap: 20px; margin: 0; padding: 0; list-style: none; }
li { padding: 24px; border: 1px solid var(--border-strong); border-radius: var(--radius); }
li > a { display: block; margin-top: 12px; color: var(--text); font-size: 24px; font-weight: 800; text-decoration: none; line-height: 1.6; }
li > a:hover { color: var(--accent); }
li p { margin: 10px 0 0; font-size: 14px; }
@media (max-width: 680px) { form { grid-template-columns: minmax(0, 1fr); gap: 12px; } label { font-size: 18px; } input { min-height: 50px; padding-left: 45px; font-size: 16px; } .field__icon { left: 16px; top: 14px; } li { padding: 20px; } li > a { font-size: 20px; } }
</style>
