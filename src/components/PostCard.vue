<script setup lang="ts">
import { formatDate } from '../lib/date';
import TagList from './TagList.vue';

defineProps<{
  href: string;
  title: string;
  description: string;
  pubDate: Date;
  tags: string[];
}>();
</script>

<template>
  <article class="card">
    <time :datetime="pubDate.toISOString()">{{ formatDate(pubDate) }}</time>
    <h2><a :href="href">{{ title }}</a></h2>
    <p>{{ description }}</p>
    <TagList :tags="tags.map((name) => ({ name }))" />
  </article>
</template>

<style scoped>
.card {
  padding: 1.5rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
  transition: border-color 0.2s;
}
.card:hover {
  border-color: var(--accent);
}
time {
  color: var(--text-muted);
  font-size: 0.875rem;
}
h2 {
  margin: 0.25rem 0 0.5rem;
  font-size: 1.25rem;
}
h2 a {
  color: var(--text);
  text-decoration: none;
}
h2 a:hover {
  color: var(--accent);
}
p {
  margin: 0 0 1rem;
  color: var(--text-muted);
}
</style>
