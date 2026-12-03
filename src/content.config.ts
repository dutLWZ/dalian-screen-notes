import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const verdictEnum = z.enum(['pass', 'warn', 'fail']);

// Verification records: a film's picture/sound/subtitles after a real DCP run.
const tests = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/tests' }),
  schema: z.object({
    title: z.string(),
    titleEn: z.string().optional(),
    date: z.coerce.date(),
    cinema: z.string(),
    cinemaEn: z.string().optional(),
    picture: verdictEnum,
    sound: verdictEnum,
    subtitle: verdictEnum,
    projector: z.string().optional(),
    server: z.string().optional(),
    productionPc: z.string().optional(),
    issues: z.array(z.string()).default([]),
    verdict: z.string(),
    cover: z.string().optional(),
  }),
});

// Guides and info pages (DCP, subtitles, Dalian cinemas, legal).
const guideSchema = z.object({
  title: z.string(),
  titleEn: z.string().optional(),
  date: z.coerce.date(),
  order: z.number().default(0),
});

export const collections = {
  tests,
  dcp: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/dcp' }),
    schema: guideSchema,
  }),
  subtitles: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/subtitles' }),
    schema: guideSchema,
  }),
  'dalian-cinemas': defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/dalian-cinemas' }),
    schema: guideSchema,
  }),
  legal: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/legal' }),
    schema: guideSchema,
  }),
};
