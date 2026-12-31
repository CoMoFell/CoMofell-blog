<script setup lang="ts">
import { SITE } from '../config';
import { isExternal, withBase } from '../lib/url';

defineProps<{ active?: string }>();
const logo = withBase('/brand/comofell.png');
</script>

<template>
  <header class="site-header">
    <div class="site-header__inner">
      <a class="brand" :href="withBase('/')" :aria-label="`${SITE.title} ロビー`">
        <span class="brand__symbol" aria-hidden="true"><img :src="logo" alt="" width="500" height="500" /></span>
        <span class="brand__wordmark" aria-hidden="true"><img :src="logo" alt="" width="500" height="500" /></span>
      </a>
      <nav class="main-nav" aria-label="メインナビゲーション">
        <a
          v-for="link in SITE.navigation"
          :key="link.href"
          :href="withBase(link.href)"
          :aria-current="active === link.href ? 'page' : undefined"
          v-bind="isExternal(link.href) ? { target: '_blank', rel: 'noopener noreferrer' } : {}"
        >{{ link.label }}</a>
      </nav>
    </div>
  </header>
</template>
