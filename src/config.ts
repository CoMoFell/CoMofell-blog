import { z } from 'astro/zod';
import { parse } from 'yaml';
import source from './data/site.yaml?raw';
import { httpsUrl, socialLink } from './lib/schema';

// ブラウザ側で動く部品からは読み込まない(YAMLの処理まで配信されるため)。
const href = z.union([z.string().regex(/^\/([^/].*\/)?$/), httpsUrl], {
  error: 'リンク先は "/blog/" か "https://..." の形で書いてください',
});

const result = z
  .strictObject({
    title: z.string().min(1),
    englishName: z.string().min(1),
    description: z.string().min(1),
    email: z.email(),
    newsTags: z.array(z.string()),
    navigation: z.array(
      z.strictObject({
        label: z.string().min(1),
        href,
        group: z.string().min(1),
        description: z.string().min(1),
      }),
    ),
    footer: z.array(z.strictObject({ label: z.string().min(1), href })),
    socials: z.array(socialLink),
  })
  .safeParse(parse(source));

if (!result.success) {
  throw new Error(`src/data/site.yaml に誤りがあります\n${z.prettifyError(result.error)}`);
}

export const SITE = result.data;
