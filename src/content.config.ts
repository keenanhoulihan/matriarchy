import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const works = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/works' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      series: z.string(),
      order: z.number().default(999),
      image: image(),
      alt: z.string(),
      number: z.string().optional(),
      translation: z.string().optional(),
      subtitle: z.string().optional(),
      colorway: z.string().optional(),
      swatch: z.string().optional(),
      subject: z.string().optional(),
      dims: z.string().optional(),
      dedication: z.string().optional(),
      detailsComingSoon: z.boolean().default(false),
    }),
});

const series = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/series' }),
  schema: z.object({
    title: z.string(),
    navLabel: z.string(),
    order: z.number(),
  }),
});

const pages = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/pages' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      name: z.string().optional(),
      credentials: z.string().optional(),
      roles: z.string().optional(),
      portrait: image().optional(),
      email: z.string().optional(),
      linkedin: z.string().optional(),
    }),
});

export const collections = { works, series, pages };
