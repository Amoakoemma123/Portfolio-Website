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

const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    context: z.string(),
    category: z.enum(['Machine learning', 'Mobile', 'Web', 'Security']),
    order: z.number(),
    featured: z.boolean().default(false),
    award: z.string().optional(),
    tech: z.array(z.string()).default([]),
    repo: z.url().optional(),
  }),
});

export const collections = { research, projects };
