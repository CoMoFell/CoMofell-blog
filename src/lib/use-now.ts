import { onBeforeUnmount, onMounted, ref } from 'vue';

/** 1分ごとに進む現在時刻。初回はビルド時刻を使い、生成済みHTMLと表示をそろえる。 */
export function useNow(builtAt: number) {
  const now = ref(builtAt);
  let timer: ReturnType<typeof setInterval> | undefined;
  const update = () => (now.value = Date.now());
  onMounted(() => {
    update();
    timer = setInterval(update, 60_000);
  });
  onBeforeUnmount(() => clearInterval(timer));
  return now;
}
