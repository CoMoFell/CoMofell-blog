<script setup lang="ts">
import { computed } from 'vue';
import { daysBetween, formatPeriod } from '../lib/date';
import { findNextEvent, type SiteEvent } from '../lib/event';
import { useNow } from '../lib/use-now';

const props = defineProps<{ events: SiteEvent[]; builtAt: number; eventsHref: string }>();
const now = useNow(props.builtAt);
const event = computed(() => findNextEvent(props.events, now.value));
const days = computed(() => (event.value ? daysBetween(now.value, event.value.startsAt) : 0));
const started = computed(() => !!event.value && event.value.startsAt <= now.value);
</script>

<template>
  <aside v-if="event" class="countdown" aria-label="次回イベント">
    <strong class="countdown__label">次回イベント</strong>
    <div class="countdown__content">
      <p v-if="started">{{ event.title }} <span class="countdown__state">開催中</span></p>
      <p v-else-if="days === 0">{{ event.title }} <span class="countdown__state">本日開催</span></p>
      <p v-else>{{ event.title }}まで <span class="countdown__days">あと <strong :style="{ '--days': days }"><span>{{ days }}</span></strong> 日</span></p>
      <span class="countdown__date">{{ formatPeriod(event.startsAt, event.endsAt) }}</span>
    </div>
    <a class="button" :href="eventsHref">イベント詳細 <span aria-hidden="true">→</span></a>
  </aside>
</template>

<style scoped>
.countdown { display: flex; align-items: center; gap: 24px; margin-top: 26px; padding: 24px 26px; border-radius: 16px; background: var(--green-soft); }
.countdown__label { flex-shrink: 0; padding-right: 28px; border-right: 1px solid var(--border-strong); font-size: 17px; }
.countdown__content { flex: 1; }
p { margin: 0; font-size: 20px; font-weight: 750; line-height: 1.6; }
.countdown__days { white-space: nowrap; }
.countdown__days strong { display: inline-block; position: relative; margin-inline: 3px; font-size: 44px; line-height: 1.15; }
.countdown__days strong::after { content: ''; position: absolute; left: 0; right: 0; bottom: -6px; height: 5px; background: var(--blue); border-radius: 4px; }
/* 正しい日数は文字として残したまま隠し、上に重ねた数字だけを数え上げる。 */
@property --days { syntax: '<integer>'; inherits: false; initial-value: 0; }
@keyframes count-up { from { --days: 0; } }
@media screen and (prefers-reduced-motion: no-preference) {
  @supports (content: '' / '') {
    .countdown__days strong { counter-reset: days var(--days); animation: count-up 1s var(--motion-ease) .3s backwards; }
    .countdown__days strong > span { opacity: 0; }
    .countdown__days strong::before { position: absolute; inset: 0; text-align: right; content: counter(days) / ''; }
  }
}
.countdown__state { margin-left: 8px; padding: 2px 14px; border-radius: 999px; background: var(--green); font-size: 16px; white-space: nowrap; }
.countdown__date { display: block; margin-top: 7px; font-size: 14px; }
.button { flex-shrink: 0; padding-inline: 20px; font-size: 13px; }
@media (max-width: 760px) {
  .countdown { flex-direction: column; align-items: flex-start; gap: 14px; padding: 20px; }
  .countdown__label { padding: 0; border: 0; }
  p { font-size: 17px; }
  .countdown__days strong { font-size: 37px; }
}
</style>
