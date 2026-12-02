import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      // Tina stores a path like src/content/series/foo.md; pages use the slug.
      series: z.string().transform((s) => s.replace(/^.*\//, '').replace(/\.md$/, '')),
      order: z.number().nullish().transform((v) => v ?? 999),
      image: image(),
      alt: z.string(),
      number: z.string().nullish(),
      translation: z.string().nullish(),
      subtitle: z.string().nullish(),
      colorway: z.string().nullish(),
      swatch: z.string().nullish(),
      subject: z.string().nullish(),
      dims: z.string().nullish(),
      dedication: z.string().nullish(),
      detailsComingSoon: z.boolean().nullish().transform((v) => !!v),
    }),
});

const series = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/series' }),
  schema: z.object({
    title: z.string(),
    navLabel: z.string(),
    intro: z.string().nullish(),
    order: z.number(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      name: z.string().nullish(),
      credentials: z.string().nullish(),
      roles: z.string().nullish(),
      portrait: image().nullish(),
      email: z.string().nullish(),
      linkedin: z.string().nullish(),
    }),
});

export const collections = { works, series, pages };
