<script setup lang="ts">
import { computed, onMounted, ref } from 'vue';
import { dateKey, formatDay, formatPeriod, formatTime, monthWeeks, shiftMonth } from '../lib/date';
import { isHosted, RELATIONSHIPS, STATUSES, type SiteEvent } from '../lib/event';
import { useNow } from '../lib/use-now';

interface CalendarPost {
  id: string;
  title: string;
  publishedAt: number;
  href: string;
}
type Kind = keyof typeof KINDS;
interface Entry {
  key: string;
  kind: Kind;
  title: string;
  start: number;
  firstDay: string;
  lastDay: string;
  event?: SiteEvent;
  href?: string;
}

const KINDS = { hosted: '主催・協賛', external: '注目・参加', blog: 'blog' } as const;
const kinds = Object.keys(KINDS) as Kind[];

const props = defineProps<{ events: SiteEvent[]; posts: CalendarPost[]; builtAt: number }>();
const now = useNow(props.builtAt);
const today = computed(() => dateKey(now.value));
const selected = ref(dateKey(props.builtAt));
const month = ref(selected.value.slice(0, 7));
const visible = ref<Kind[]>([...kinds]);
const category = ref('');

const categories = [...new Set(props.events.map((event) => event.category))];
const entries: Entry[] = [
  ...props.events.map((event): Entry => ({
    key: `event-${event.id}`,
    kind: isHosted(event) ? 'hosted' : 'external',
    title: event.status === 'cancelled' || event.status === 'postponed' ? `${event.title}（${STATUSES[event.status]}）` : event.title,
    start: event.startsAt,
    firstDay: dateKey(event.startsAt),
    // 0時ちょうどに終わる場合、その日は開催日に含めない。
    lastDay: dateKey(event.endsAt - 1),
    event,
    href: event.url,
  })),
  ...props.posts.map((post): Entry => ({
    key: `post-${post.id}`,
    kind: 'blog',
    title: post.title,
    start: post.publishedAt,
    firstDay: dateKey(post.publishedAt),
    lastDay: dateKey(post.publishedAt),
    href: post.href,
  })),
].sort((a, b) => a.start - b.start);

const shown = computed(() =>
  entries.filter(
    (entry) => visible.value.includes(entry.kind) && (!entry.event || !category.value || entry.event.category === category.value),
  ),
);
const entriesOn = (day: string) => shown.value.filter((entry) => entry.firstDay <= day && day <= entry.lastDay);
const weeks = computed(() => monthWeeks(month.value));
const monthLabel = computed(() => `${month.value.slice(0, 4)}年${Number(month.value.slice(5))}月`);
const monthEntries = computed(() =>
  shown.value.filter((entry) => entry.firstDay.slice(0, 7) <= month.value && month.value <= entry.lastDay.slice(0, 7)),
);
const selectedEntries = computed(() => entriesOn(selected.value));
const selectedLabel = computed(() => formatDay(Date.parse(`${selected.value}T00:00:00+09:00`)));

const goToday = () => {
  selected.value = today.value;
  month.value = today.value.slice(0, 7);
};
const relationshipLabels = (event: SiteEvent) => event.relationships.map((item) => RELATIONSHIPS[item]).join('・');

onMounted(goToday);
</script>

<template>
  <div class="filter" role="group" aria-label="表示する項目">
    <strong class="filter__label">表示</strong>
    <label v-for="kind in kinds" :key="kind" class="kind" :class="`kind--${kind}`"><input v-model="visible" type="checkbox" :value="kind" />{{ KINDS[kind] }}</label>
    <label v-if="categories.length > 1" class="category">イベント種別 <select v-model="category"><option value="">すべて</option><option v-for="item in categories" :key="item">{{ item }}</option></select></label>
    <span class="filter__aside">日本時間</span>
  </div>

  <div class="month">
    <button class="month__arrow" type="button" aria-label="前の月" @click="month = shiftMonth(month, -1)">‹</button>
    <h2 aria-live="polite">{{ monthLabel }}</h2>
    <button class="month__arrow" type="button" aria-label="次の月" @click="month = shiftMonth(month, 1)">›</button>
    <button class="month__today" type="button" @click="goToday">今日</button>
  </div>

  <div class="grid">
    <table>
      <caption class="sr-only">{{ monthLabel }}のカレンダー</caption>
      <thead><tr><th v-for="day in ['月', '火', '水', '木', '金', '土', '日']" :key="day" scope="col">{{ day }}</th></tr></thead>
      <tbody>
        <tr v-for="week in weeks" :key="week[0]">
          <td v-for="day in week" :key="day" :class="{ 'is-outside': !day.startsWith(month), 'is-today': day === today, 'is-selected': day === selected }">
            <button type="button" :aria-pressed="day === selected" @click="selected = day">
              <span class="day" :aria-label="`${Number(day.slice(5, 7))}月${Number(day.slice(8))}日`">{{ Number(day.slice(8)) }}</span>
              <span v-for="entry in entriesOn(day)" :key="entry.key" class="entry" :class="`entry--${entry.kind}`">{{ entry.title }}</span>
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>

  <section class="detail detail--day" aria-live="polite">
    <h2 class="section-title">{{ selectedLabel }}の予定</h2>
    <p v-if="!selectedEntries.length">予定や公開記事はありません。</p>
    <article v-for="entry in selectedEntries" :key="entry.key">
      <div class="detail__badges">
        <template v-if="entry.event"><span class="badge badge--outline">{{ relationshipLabels(entry.event) }}</span><span class="badge badge--gray">{{ entry.event.category }}</span><span class="badge">{{ STATUSES[entry.event.status] }}</span></template>
        <span v-else class="badge badge--gray">blog</span>
      </div>
      <h3>{{ entry.event?.title ?? entry.title }}</h3>
      <dl v-if="entry.event">
        <dt>開催日時</dt><dd>{{ formatPeriod(entry.event.startsAt, entry.event.endsAt) }}</dd>
        <dt>開催地</dt><dd>{{ entry.event.location }}</dd>
      </dl>
      <p v-else>{{ formatTime(entry.start) }} 公開</p>
      <a v-if="entry.event && entry.href" class="button button--blue" :href="entry.href" target="_blank" rel="noopener noreferrer">イベントHPへ <span aria-hidden="true">↗</span><span class="sr-only">（外部サイト）</span></a>
      <a v-else-if="entry.href" class="button" :href="entry.href">記事を読む <span aria-hidden="true">→</span></a>
    </article>
  </section>

  <section class="detail detail--month" :aria-label="`${monthLabel}の予定`">
    <p v-if="!monthEntries.length">この月の予定や公開記事はありません。</p>
    <article v-for="entry in monthEntries" :key="entry.key">
      <div class="detail__badges"><span class="entry" :class="`entry--${entry.kind}`">{{ entry.event ? relationshipLabels(entry.event) : 'blog' }}</span><span v-if="entry.event">{{ entry.event.category }}</span></div>
      <h3>{{ entry.title }}</h3>
      <p v-if="entry.event">{{ formatPeriod(entry.event.startsAt, entry.event.endsAt) }}<br />{{ entry.event.location }}</p>
      <p v-else>{{ formatDay(entry.start) }} 公開</p>
      <a v-if="entry.event && entry.href" class="text-link" :href="entry.href" target="_blank" rel="noopener noreferrer">イベントHPへ <span aria-hidden="true">↗</span><span class="sr-only">（外部サイト）</span></a>
      <a v-else-if="entry.href" class="text-link" :href="entry.href">記事を読む <span aria-hidden="true">→</span></a>
    </article>
  </section>
</template>

<style scoped>
button { cursor: pointer; }
.kind { display: inline-flex; align-items: center; gap: 8px; padding: 5px 20px; border: 1px solid var(--border-strong); border-radius: 999px; font-weight: 650; cursor: pointer; }
.kind input { margin: 0; accent-color: var(--accent); }
.kind--hosted { background: #d8efbc; border-color: #d8efbc; }
.kind--external { border-color: var(--accent); }
.kind--blog { background: #e4e6eb; }
.category { font-size: 14px; font-weight: 650; }
.category select { margin-left: 8px; padding: 6px 12px; border: 1px solid var(--border-strong); border-radius: 999px; background: white; }
.month { display: grid; grid-template-columns: 1fr auto auto auto 1fr; align-items: center; gap: 24px; margin: 32px 0 24px; }
.month h2 { margin: 0; min-width: 7em; text-align: center; font-size: 28px; }
.month__arrow { width: 44px; height: 44px; border: 1px solid var(--border-strong); border-radius: 9px; background: white; color: var(--accent); font-size: 30px; line-height: 1; }
.month__arrow:first-child { grid-column: 2; }
.month__today { justify-self: end; min-height: 44px; padding: 3px 20px; border: 1px solid var(--accent); border-radius: 9px; background: white; font-size: 15px; font-weight: 700; }
.month button:hover { background: var(--blue-soft); }
.grid { overflow: hidden; border: 1px solid var(--border-strong); border-radius: 12px; }
table { width: 100%; table-layout: fixed; border-spacing: 0; line-height: 1.4; }
th, td { border-right: 1px solid var(--border); border-bottom: 1px solid var(--border); }
tr > :last-child { border-right: 0; }
tbody tr:last-child td { border-bottom: 0; }
th { padding: 13px 0; background: #f2f3f5; font-size: 18px; }
tr > :nth-child(6) { background: #eff8fe; color: var(--accent); }
tr > :nth-child(7) { background: #fff4f4; color: #ce3045; }
td { height: 118px; padding: 0; vertical-align: top; }
td button { display: flex; flex-direction: column; gap: 5px; width: 100%; height: 100%; min-height: 118px; padding: 8px; border: 0; background: none; text-align: left; }
td button:hover { background: rgb(148 195 97 / .12); }
td button:focus-visible { outline-offset: -3px; }
.day { padding-left: 3px; font-size: 20px; font-weight: 750; }
.is-outside .day { color: #707684; font-weight: 500; }
.is-today .day { width: 34px; padding: 3px 0; border-radius: 50%; background: var(--green); color: var(--text); text-align: center; }
.is-selected button { border-radius: 9px; box-shadow: inset 0 0 0 3px var(--text); }
.entry { display: block; padding: 5px 8px; border: 1px solid transparent; border-radius: 8px; color: var(--text); font-size: 12px; font-weight: 700; line-height: 1.5; }
.entry--hosted { background: #d3ecb1; }
.entry--external { background: white; border-color: var(--accent); }
.entry--blog { background: #e4e6eb; }
.detail { margin-top: 30px; padding: 24px 28px; border: 1px solid var(--green); border-radius: 13px; }
.detail .section-title { margin: 0 0 16px; font-size: 24px; }
.detail p { margin: 0 0 14px; }
.detail article + article { margin-top: 24px; padding-top: 24px; border-top: 1px solid var(--border); }
.detail__badges { display: flex; flex-wrap: wrap; align-items: center; gap: 10px; font-size: 13px; }
.detail h3 { margin: 10px 0; font-size: 22px; }
dl { display: grid; grid-template-columns: auto 1fr; gap: 8px 24px; margin: 0 0 18px; }
dt { font-weight: 750; }
dd { margin: 0; }
.detail--month { display: none; }
@media (max-width: 760px) {
  .kind { padding: 5px 14px; font-size: 13px; }
  .month { grid-template-columns: auto 1fr auto auto; gap: 10px; margin-block: 24px 18px; }
  .month__arrow:first-child { grid-column: auto; }
  .month h2 { min-width: 0; font-size: 22px; }
  .month__today { padding-inline: 12px; font-size: 13px; }
  .grid, .detail--day { display: none; }
  .detail--month { display: block; margin-top: 0; padding: 20px; }
  .detail h3 { font-size: 18px; }
  .detail p { font-size: 14px; }
}
</style>
