import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';
import { slugifyTag } from './lib/tags';

const labels = z.array(z.string()).default([]).transform(values => {
  const slugs = values.map(slugifyTag);
  return values.filter((_, index) => slugs[index] !== '' && slugs.indexOf(slugs[index]) === index);
});

const blog = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    date: z.coerce.date(),
    // Tags with the same slug share an archive page, so keep the first spelling.
    tags: labels,
    categories: labels,
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
