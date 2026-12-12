import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const docs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/docs' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number(),
    /** A name from components/Icon.astro. */
    icon: z.string().default('book'),
    /** Two or three one-line takeaways, shown as “In short” above the article. */
    summary: z.array(z.string()).optional(),
  }),
});

const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    draft: z.boolean().default(false),
  }),
});

// Search landing pages, served at the site root (/for-claude-code, …) by src/pages/[guide].astro.
const guides = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/guides' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Footer order. */
    order: z.number(),
    /** Short name for the footer and the "More guides" list. */
    label: z.string(),
  }),
});

export const collections = { docs, blog, guides };
