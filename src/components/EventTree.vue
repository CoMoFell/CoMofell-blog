<script setup lang="ts">
import { computed, ref } from 'vue';
import { dateKey, formatDots, formatPeriod } from '../lib/date';
import { findNextEvent, isHosted, type SiteEvent } from '../lib/event';
import { useNow } from '../lib/use-now';

const props = defineProps<{ events: SiteEvent[]; builtAt: number }>();
const now = useNow(props.builtAt);
const next = computed(() => findNextEvent(props.events, now.value));

// 開催時刻を過ぎただけのイベントは載せず、`completed` と記録したものだけを実績とする。
const history = props.events
  .filter((event) => event.status === 'completed' && isHosted(event))
  .sort((a, b) => b.startsAt - a.startsAt);
const yearOf = (event: SiteEvent) => dateKey(event.startsAt).slice(0, 4);
const years = [...new Set(history.map(yearOf))];
const selected = ref('');
const groups = computed(() =>
  years
    .filter((year) => !selected.value || year === selected.value)
    .map((year) => ({ year, events: history.filter((event) => yearOf(event) === year) })),
);
</script>

<template>
  <section v-if="next" class="upcoming" aria-labelledby="upcoming-heading">
    <div class="upcoming__label">
      <h2 id="upcoming-heading" class="section-title">次回開催</h2>
      <span class="badge">{{ next.startsAt <= now ? '開催中' : '開催予定' }}</span>
    </div>
    <time class="upcoming__date" :datetime="dateKey(next.startsAt)">{{ formatDots(next.startsAt) }}</time>
    <h3>{{ next.title }}</h3>
    <p>{{ formatPeriod(next.startsAt, next.endsAt) }}<br />{{ next.location }}</p>
    <a v-if="next.url" class="button button--blue" :href="next.url" target="_blank" rel="noopener noreferrer">イベントHPへ <span aria-hidden="true">↗</span><span class="sr-only">（外部サイト）</span></a>
  </section>

  <section v-if="history.length" class="section" aria-labelledby="history-heading">
    <h2 id="history-heading" class="section-title">開催済みイベント</h2>
    <div v-if="years.length > 1" class="filter" role="group" aria-label="開催年">
      <span class="filter__label">開催年</span>
      <button v-for="year in ['', ...years]" :key="year" class="filter__option" type="button" :aria-pressed="selected === year" @click="selected = year">{{ year || 'すべて' }}</button>
      <span class="filter__aside">新しい順 ↓</span>
    </div>
    <div class="tree">
      <section v-for="group in groups" :key="group.year" class="tree__year" :aria-label="`${group.year}年`">
        <h3 class="tree__year-label">{{ group.year }}</h3>
        <ol>
          <li v-for="(event, index) in group.events" :key="event.id" class="tree__item" :class="{ 'tree__item--right': index % 2 }">
            <article class="tree__card">
              <time :datetime="dateKey(event.startsAt)">{{ formatDots(event.startsAt) }}</time>
              <span class="badge">{{ event.category }}</span>
              <h4>{{ event.title }}</h4>
              <a v-if="event.url" class="text-link" :href="event.url" target="_blank" rel="noopener noreferrer">イベントHPへ <span aria-hidden="true">↗</span><span class="sr-only">（{{ event.title }}、外部サイト）</span></a>
            </article>
          </li>
        </ol>
      </section>
    </div>
  </section>

  <p v-if="!next && !history.length" class="empty-state">公開中のイベントはまだありません。決まり次第、このページでお知らせします。</p>
</template>

<style scoped>
.upcoming { padding: 30px 40px; border: 2px solid var(--green); border-right-color: var(--blue); border-radius: 18px; background: linear-gradient(110deg, #f7fdec, #f0fafb); }
.upcoming__label { display: flex; align-items: center; gap: 24px; }
.upcoming .section-title { margin: 0; }
.upcoming__date { display: block; margin-top: 12px; font-size: clamp(2.5rem, 6vw, 4.5rem); line-height: 1.4; font-weight: 850; letter-spacing: -.03em; }
.upcoming h3 { margin: 0 0 10px; font-size: clamp(1.6rem, 4vw, 2.7rem); }
.upcoming p { margin: 0 0 22px; }
.tree { position: relative; padding-block: 8px; }
.tree::before { position: absolute; top: 20px; bottom: 0; left: calc(50% - 2px); width: 4px; content: ''; background: linear-gradient(var(--green) 0 76%, var(--blue)); }
.tree__year { position: relative; }
.tree__year-label { position: relative; width: fit-content; min-width: 155px; margin: 0 auto 18px; padding: 3px 32px; border-radius: 999px; background: #d7efb9; font-size: 25px; text-align: center; }
.tree__year:nth-child(even) .tree__year-label { background: #d9f3ff; }
ol { margin: 0; padding: 0 14px 22px; list-style: none; }
.tree__item { position: relative; width: calc(50% - 50px); }
.tree__item + .tree__item { margin-top: -22px; }
.tree__item--right { margin-left: calc(50% + 50px); }
.tree__item::before { position: absolute; content: ''; width: 50px; height: 3px; right: -50px; top: 62px; background: var(--green); }
.tree__item::after { position: absolute; content: ''; width: 18px; height: 18px; right: -60px; top: 54px; border: 3px solid var(--green); border-radius: 50%; background: white; }
.tree__item--right::before { left: -50px; right: auto; }
.tree__item--right::after { left: -60px; right: auto; }
.tree__card { padding: 22px 26px; border: 1px solid var(--border-strong); border-radius: var(--radius); background: white; }
.tree__card time { display: block; font-size: 24px; font-weight: 800; }
.tree__card h4 { margin: 8px 0 10px; font-size: 21px; }
.tree__card .text-link { font-size: 13px; }
/* スクロールに合わせて幹が伸び、丸 → 枝 → カードの順に現れる。
   圧縮時に壊れるため、animation-timeline は省略形の animation と一緒に使わない。 */
@keyframes trunk { from { clip-path: inset(0 0 100%); } to { clip-path: inset(0); } }
@keyframes dot { from { scale: 0; } }
@keyframes branch { from { scale: 0 1; } }
@keyframes slide { from { opacity: 0; translate: var(--from) 0; } }
@media screen and (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .tree::before, .tree__item::before, .tree__item::after, .tree__card { animation-timing-function: linear; animation-fill-mode: both; }
    .tree { view-timeline: --tree; view-timeline-inset: 0px 40px; }
    .tree::before { animation-name: trunk; animation-timeline: --tree; animation-range: entry-crossing 0% entry-crossing 100%; }
    .tree__item { --from: -24px; view-timeline: --event; }
    .tree__item--right { --from: 24px; }
    .tree__item::before { transform-origin: right; animation-name: branch; animation-timeline: --event; animation-range: entry 100px entry 150px; }
    .tree__item--right::before { transform-origin: left; }
    .tree__item::after { animation-name: dot; animation-timeline: --event; animation-range: entry 90px entry 120px; }
    .tree__card { animation-name: slide; animation-timeline: --event; animation-range: entry 80px entry 170px; }
  }
}
@media (max-width: 680px) {
  .upcoming { padding: 22px; }
  .upcoming__label { gap: 16px; }
  .tree::before { left: 12px; }
  .tree__year-label { margin-left: 0; min-width: 100px; font-size: 21px; }
  ol { padding: 0 0 24px 40px; }
  .tree__item, .tree__item--right { width: 100%; margin: 0; }
  .tree__item + .tree__item { margin-top: 22px; }
  .tree__item { --from: -16px; }
  .tree__item::before { left: -27px; right: auto; width: 27px; transform-origin: left; }
  .tree__item::after { left: -35px; right: auto; }
  .tree__card { padding: 18px; }
  .tree__card time { font-size: 20px; }
  .tree__card h4 { font-size: 18px; }
}
</style>
