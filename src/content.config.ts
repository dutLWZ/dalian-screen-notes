import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Guides and info pages (find cinema, DCP, subtitles, legal).
const guideSchema = z.object({
  title: z.string(),
  date: z.coerce.date(),
  order: z.number().default(0),
});

export const collections = {
  'find-cinema': defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/find-cinema' }),
    schema: guideSchema,
  }),
  dcp: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/dcp' }),
    schema: guideSchema,
  }),
  subtitles: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/subtitles' }),
    schema: guideSchema,
  }),
  legal: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/legal' }),
    schema: guideSchema,
  }),
};
