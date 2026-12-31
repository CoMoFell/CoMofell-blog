// 表示も日付の計算も日本時間で行う。
const DAY = 86_400_000;
const JST_OFFSET = 9 * 3_600_000;

const longDate = new Intl.DateTimeFormat('ja-JP', { dateStyle: 'long', timeZone: 'Asia/Tokyo' });
const weekday = new Intl.DateTimeFormat('ja-JP', { weekday: 'short', timeZone: 'Asia/Tokyo' });
const time = new Intl.DateTimeFormat('ja-JP', {
  hour: '2-digit',
  minute: '2-digit',
  hourCycle: 'h23',
  timeZone: 'Asia/Tokyo',
});

export const formatDate = (date: Date) => longDate.format(date);

/** 日本時間の日付。例: `2027-01-16` */
export const dateKey = (timestamp: number) =>
  new Date(timestamp + JST_OFFSET).toISOString().slice(0, 10);

/** 例: `2027.01.16` */
export const formatDots = (timestamp: number) => dateKey(timestamp).replaceAll('-', '.');

/** 例: `2027.01.16（土）` */
export const formatDay = (timestamp: number) =>
  `${formatDots(timestamp)}（${weekday.format(timestamp)}）`;

export const formatTime = (timestamp: number) => time.format(timestamp);

/** 例: `2027.01.16（土） 13:00–17:00` */
export function formatPeriod(start: number, end: number): string {
  const sameDay = dateKey(start) === dateKey(end);
  return sameDay
    ? `${formatDay(start)} ${formatTime(start)}–${formatTime(end)}`
    : `${formatDay(start)} ${formatTime(start)} – ${formatDay(end)} ${formatTime(end)}`;
}

/** 日本時間の暦日で数えた日数差。 */
export const daysBetween = (from: number, to: number) =>
  Math.floor((to + JST_OFFSET) / DAY) - Math.floor((from + JST_OFFSET) / DAY);

/** 月曜始まりの月カレンダー。各週は日付キー7つ。`month` は `2027-01` の形。 */
export function monthWeeks(month: string): string[][] {
  const first = Date.parse(`${month}-01T00:00:00Z`);
  const lead = (new Date(first).getUTCDay() + 6) % 7;
  const next = Date.parse(`${shiftMonth(month, 1)}-01T00:00:00Z`);
  const count = Math.ceil((lead + (next - first) / DAY) / 7);
  return Array.from({ length: count }, (_, week) =>
    Array.from({ length: 7 }, (_, day) =>
      new Date(first + (week * 7 + day - lead) * DAY).toISOString().slice(0, 10),
    ),
  );
}

export function shiftMonth(month: string, amount: number): string {
  const [year = 0, number = 1] = month.split('-').map(Number);
  return new Date(Date.UTC(year, number - 1 + amount, 1)).toISOString().slice(0, 7);
}
