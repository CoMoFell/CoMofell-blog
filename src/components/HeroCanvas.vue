<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue';
import type { HeroScene } from '../wasm/graphics';

// 描画できない間は透明のままにし、背後のCSS背景を見せる。
const canvas = ref<HTMLCanvasElement>();
const ready = ref(false);
const cleanups: (() => void)[] = [];
let unmounted = false;

onMounted(() => {
  const element = canvas.value;
  if (!element) return;
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const darkMode = matchMedia('(prefers-color-scheme: dark)');

  let scene: HeroScene | undefined;
  let loading = false;
  let visible = false;
  let frame = 0;

  const draw = (time: number) => {
    scene?.render(time, darkMode.matches);
    ready.value = true;
    frame = requestAnimationFrame(draw);
  };

  const resize = () => scene?.resize(element.clientWidth, element.clientHeight, devicePixelRatio);

  const dispose = () => {
    cancelAnimationFrame(frame);
    ready.value = false;
    scene?.free();
    scene = undefined;
  };

  const load = async () => {
    loading = true;
    try {
      const wasm = await import('../wasm/graphics');
      await wasm.default();
      if (unmounted) return;
      scene = new wasm.HeroScene(element);
      resize();
      update();
    } catch (error) {
      console.warn('背景描画を利用できないため、静的な背景を表示します。', error);
    }
  };

  // 見えていて、かつ動きが許可されている間だけ描画する。
  const update = () => {
    cancelAnimationFrame(frame);
    if (reducedMotion.matches) ready.value = false;
    if (!visible || reducedMotion.matches) return;
    if (scene) frame = requestAnimationFrame(draw);
    else if (!loading) void load();
  };

  const intersection = new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? false;
    update();
  });
  const sizing = new ResizeObserver(resize);
  intersection.observe(element);
  sizing.observe(element);
  reducedMotion.addEventListener('change', update);
  element.addEventListener('webglcontextlost', dispose);

  cleanups.push(
    () => intersection.disconnect(),
    () => sizing.disconnect(),
    () => reducedMotion.removeEventListener('change', update),
    () => element.removeEventListener('webglcontextlost', dispose),
    dispose,
  );
});

onBeforeUnmount(() => {
  unmounted = true;
  for (const cleanup of cleanups) cleanup();
});
</script>

<template>
  <canvas ref="canvas" :class="{ ready }" aria-hidden="true"></canvas>
</template>

<style scoped>
canvas {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  transition: opacity 0.8s;
}
canvas.ready {
  opacity: 1;
}
</style>
