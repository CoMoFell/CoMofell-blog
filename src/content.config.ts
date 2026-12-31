import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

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
  loader: glob({ base: './src/content/posts', pattern: '**/*.md' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1),
    pubDate: dateTime,
    updatedDate: dateTime.optional(),
    tags: z.array(tag).default([]),
  }),
});

export const collections = { posts };
