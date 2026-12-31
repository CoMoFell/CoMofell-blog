// ビルド時とブラウザの両方で使う、イベントの型と判定。

export const RELATIONSHIPS = {
  organizer: '主催',
  sponsor: '協賛',
  watching: '注目',
  attending: '参加',
} as const;

export const STATUSES = {
  scheduled: '開催予定',
  completed: '開催済み',
  cancelled: '中止',
  postponed: '延期',
} as const;

export interface SiteEvent {
  id: string;
  title: string;
  category: string;
  relationships: (keyof typeof RELATIONSHIPS)[];
  status: keyof typeof STATUSES;
  startsAt: number;
  endsAt: number;
  location: string;
  url?: string;
}

/** 主催・協賛のイベントか。注目・参加だけのイベントは、CoMoFellの実績として扱わない。 */
export const isHosted = (event: SiteEvent) =>
  event.relationships.some((item) => item === 'organizer' || item === 'sponsor');

/** 開催中か、これから開催する主催・協賛イベントのうち最も近いもの。 */
export const findNextEvent = (events: SiteEvent[], now: number) =>
  events
    .filter((event) => event.status === 'scheduled' && isHosted(event) && event.endsAt > now)
    .sort((a, b) => a.startsAt - b.startsAt)[0];
