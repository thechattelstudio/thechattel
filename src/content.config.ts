import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const collections4 = ['Coral Stone', 'Jalousie', 'Gable', 'Fretwork'] as const;

const journal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/journal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    series: z.enum(['Field notes', 'The journey', 'Principles', 'Essays', 'Studio news']),
    date: z.coerce.date(),
    cover: z.string().optional(),
    originalUrl: z.string().optional(),
    // Place the essay is about, added to lookups so names resolve to the right thing (e.g. 'Havana, Cuba').
    place: z.string().optional(),
    featured: z.boolean().default(false),
    previews: z.enum(['bold', 'links', 'none']).default('bold'),
    draft: z.boolean().default(false),
  }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/work' }),
  schema: z.object({
    title: z.string(),
    collection: z.enum(collections4),
    location: z.string(),
    year: z.number().optional(),
    summary: z.string(),
    cover: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    sample: z.boolean().default(false),
    draft: z.boolean().default(false),
  }),
});

const highlights = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/highlights' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    dateLabel: z.string().optional(),
    summary: z.string(),
    link: z.string().optional(),
  }),
});

// Guest features only publish when the creator has approved them.
const features = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/features' }),
  schema: z.object({
    title: z.string(),
    creator: z.string(),
    role: z.string(),
    creatorLink: z.string().optional(),
    photoCredit: z.string(),
    summary: z.string(),
    cover: z.string().optional(),
    gallery: z.array(z.string()).default([]),
    date: z.coerce.date(),
    permissionConfirmed: z.boolean().default(false),
    approvedByCreator: z.boolean().default(false),
  }),
});

export const collections = { journal, work, highlights, features };
