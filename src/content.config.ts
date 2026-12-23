import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { PROJECT_TYPES, TOPICS } from './data/topics';

const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/, 'Use YYYY-MM in quotes, for example "2026-09"');

const projects = defineCollection({
  // Folders that start with an underscore, such as _template, are skipped.
  loader: glob({ pattern: '[!_]*/index.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.strictObject({
      title: z.string(),
      shortTitle: z.string().optional(),
      headline: z.string().optional(),
      summary: z.string(),
      place: z.string(),
      award: z.string().optional(),
      start: month,
      end: month.optional(),
      when: z.string().optional(),
      type: z.enum(PROJECT_TYPES),
      topics: z.array(z.enum(TOPICS)).min(1),
      keywords: z.array(z.string()).default([]),
      featured: z.number().int().positive().optional(),
      cover: image().optional(),
      coverAlt: z.string().optional(),
      coverCaption: z.string().optional(),
      role: z.string().optional(),
      collaborators: z.string().optional(),
      paper: z.string().optional(),
      links: z.array(z.strictObject({ label: z.string(), url: z.url() })).default([]),
      draft: z.boolean().default(false),
    }),
});

export const collections = { projects };
