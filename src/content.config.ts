import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { RELATIONSHIPS, STATUSES } from './lib/event';
import { httpsUrl, socialLink } from './lib/schema';

// `_` で始まるファイルはひな形として扱い、サイトには載せない。
const markdown = (name: string) =>
  glob({ base: `./src/content/${name}`, pattern: '**/[^_]*.md' });

// 時差がないと公開が9時間ずれるため、必ず指定させる。
const dateTime = z.iso
  .datetime({
    offset: true,
    error: '日時は "2027-01-10T09:00:00+09:00" のように、引用符と時差(+09:00)を付けてください',
  })
  .transform((value) => new Date(value));

// タグはURLとフォルダ名になるため、使える文字を限定する。
const tag = z.string().regex(/^[\p{L}\p{N}]([\p{L}\p{M}\p{N} .+#_-]*[\p{L}\p{M}\p{N}+#])?$/u, {
  error: 'タグに使える記号は . + # _ - と空白だけです(先頭は文字か数字)',
});

const posts = defineCollection({
  loader: markdown('posts'),
  schema: ({ image }) =>
    z
      .object({
        title: z.string().min(1),
        description: z.string().min(1),
        pubDate: dateTime,
        updatedDate: dateTime.optional(),
        tags: z.array(tag).default([]),
        author: reference('members').optional(),
        coverImage: image().optional(),
        coverAlt: z.string().optional(),
      })
      .refine((post) => !post.coverImage || post.coverAlt, {
        path: ['coverAlt'],
        error: 'coverImage を使う場合は、画像の内容を coverAlt に書いてください',
      }),
});

const events = defineCollection({
  loader: markdown('events'),
  schema: z
    .object({
      title: z.string().min(1),
      category: z.string().min(1),
      relationships: z.array(z.enum(Object.keys(RELATIONSHIPS) as (keyof typeof RELATIONSHIPS)[])).min(1),
      status: z.enum(Object.keys(STATUSES) as (keyof typeof STATUSES)[]),
      publishedAt: dateTime,
      startsAt: dateTime,
      endsAt: dateTime,
      location: z.string().min(1),
      url: httpsUrl.optional(),
      draft: z.boolean().default(false),
    })
    .refine((event) => event.startsAt < event.endsAt, {
      path: ['endsAt'],
      error: 'endsAt は startsAt より後の日時にしてください',
    }),
});

const members = defineCollection({
  loader: markdown('members'),
  schema: z.object({
    name: z.string().min(1),
    github: z.string().regex(/^[A-Za-z0-9-]+$/, { error: 'GitHubのユーザー名を書いてください' }),
    roles: z.array(z.string().min(1)).default([]),
    order: z.number().default(100),
    socials: z.array(socialLink).default([]),
    draft: z.boolean().default(false),
  }),
});

const legal = defineCollection({
  loader: markdown('legal'),
  schema: z
    .object({
      title: z.string().min(1),
      lead: z.string().min(1),
      description: z.string().min(1),
      draft: z.boolean(),
      effectiveDate: dateTime.nullable(),
      updatedAt: dateTime.nullable(),
    })
    .refine((page) => page.draft || page.effectiveDate, {
      path: ['effectiveDate'],
      error: '公開する(draft: false)には、施行日 effectiveDate が必要です',
    }),
});

export const collections = { posts, events, members, legal };
