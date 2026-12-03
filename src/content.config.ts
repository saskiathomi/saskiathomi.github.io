// Content collections. Each Markdown file in src/content/<name>/ is one entry.
// The schemas below list the fields each kind of entry may have; a missing
// required field or a malformed date stops the build with a clear message.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const entry = {
  title: z.string(),
  date: z.coerce.date(),
  permalink: z.string().optional(),
  venue: z.string().optional(),
  type: z.string().optional(),
  location: z.string().optional(),
  excerpt: z.string().optional(),
};

const publications = defineCollection({
  loader: glob({ pattern: '[0-9]*.md', base: './src/content/publications' }),
  schema: z.object({
    ...entry,
    category: z.enum(['dissertation', 'books', 'manuscripts', 'conferences']),
    paperurl: z.string().url().optional(),
    citation: z.string().optional(),
  }),
});

const talks = defineCollection({
  loader: glob({ pattern: '[0-9]*.md', base: './src/content/talks' }),
  schema: z.object({ ...entry, link: z.string().url().optional() }),
});

const teaching = defineCollection({
  loader: glob({ pattern: '[0-9]*.md', base: './src/content/teaching' }),
  schema: z.object(entry),
});

const media = defineCollection({
  loader: glob({ pattern: '[0-9]*.md', base: './src/content/media' }),
  schema: z.object({ ...entry, link: z.string().url().optional() }),
});

const news = defineCollection({
  loader: glob({ pattern: '[0-9]*.md', base: './src/content/news' }),
  schema: z.object({ title: z.string(), date: z.coerce.date(), link: z.string().optional() }),
});

const pages = defineCollection({
  loader: glob({ pattern: '*/*.md', base: './src/content/pages' }),
  schema: z.object({
    title: z.string(),
    tagline: z.string().optional(),
    currently: z.array(z.string()).optional(),
  }),
});

export const collections = { publications, talks, teaching, media, news, pages };
