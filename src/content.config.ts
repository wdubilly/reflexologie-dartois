import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    maj: z.preprocess((v) => v || undefined, z.coerce.date().optional()),
    image: z.string().optional().nullable(),
    alt: z.string().optional().nullable(),
    brouillon: z.boolean().default(false),
  }),
});
export const collections = { blog };
