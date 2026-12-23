import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const link = z.object({ label: z.string(), url: z.url() });

const research = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/research' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    order: z.number(),
    topics: z.array(z.string()),
    links: z.array(link),
  }),
});

// A project with "screens" and text below the front matter gets its own case study page.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      context: z.string(),
      category: z.enum(['Machine learning', 'Mobile', 'Web', 'Security']),
      order: z.number(),
      featured: z.boolean().default(false),
      award: z.string().optional(),
      tech: z.array(z.string()).default([]),
      repo: z.url().optional(),
      screens: z.array(z.object({ src: image(), alt: z.string(), caption: z.string() })).default([]),
      chart: z
        .object({
          title: z.string(),
          note: z.string(),
          bars: z.array(z.object({ label: z.string(), value: z.number(), highlight: z.boolean().default(false) })),
        })
        .optional(),
    }),
});

export const collections = { research, projects };
