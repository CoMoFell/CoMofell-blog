<script setup lang="ts">
import { tagUrl } from '../lib/url';

defineProps<{ tags: { name: string; count?: number }[] }>();
</script>

<template>
  <ul v-if="tags.length" class="tags" aria-label="タグ">
    <li v-for="tag in tags" :key="tag.name">
      <a :href="tagUrl(tag.name)">{{ tag.name }}<span v-if="tag.count"> ({{ tag.count }})</span></a>
    </li>
  </ul>
</template>

<style scoped>
.tags {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin: 0;
  padding: 0;
  list-style: none;
}
a {
  display: block;
  padding: 0.125rem 0.75rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent);
  font-size: 0.8125rem;
  text-decoration: none;
}
a:hover {
  text-decoration: underline;
}
</style>
