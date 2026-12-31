import { z } from 'astro/zod';

export const httpsUrl = z.url({
  protocol: /^https$/,
  error: 'URLは https:// から始まる形で書いてください',
});

export const socialLink = z.object({
  label: z.string().min(1),
  platform: z.string().optional(),
  url: httpsUrl,
});

export type SocialLink = z.infer<typeof socialLink>;
