import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { domainIds, projectTypes, type ProjectType } from './data/domains';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    // One line under the title.
    tagline: z.string(),
    // Two or three sentences for the project cards.
    summary: z.string(),
    year: z.number(),
    period: z.string(),
    status: z.enum(['completed', 'ongoing']).default('completed'),
    // Drafts are kept in the repo but never rendered.
    draft: z.boolean().default(false),
    featured: z.boolean().default(false),
    // Lower comes first; ties are broken by year, newest first.
    order: z.number().default(100),
    domains: z.array(z.enum(domainIds)).min(1),
    languages: z.array(z.string()).min(1),
    tools: z.array(z.string()).default([]),
    // Leave out to show no type on the card or the page.
    type: z.enum(Object.keys(projectTypes) as [ProjectType, ...ProjectType[]]).optional(),
    context: z.string().optional(),
    team: z.string().optional(),
    role: z.string().optional(),
    visibility: z.enum(['public', 'private']),
    // Set to false to hide the "Open source" badge on a public project's page.
    showOpenSource: z.boolean().default(true),
    repo: z.string().optional(),
    // A URL, or a path under public/ for a demo hosted on this site.
    live: z.string().optional(),
    // A short video played on the project page. Paths are under public/.
    video: z
      .object({ src: z.string(), poster: z.string(), length: z.string(), caption: z.string() })
      .optional(),
    // Screenshot under public/ (e.g. 'projects/bench.jpg'); otherwise a cover is generated.
    cover: z.string().optional(),
    // Short line printed on the generated cover.
    motif: z.string().optional(),
    highlights: z.array(z.object({ value: z.string(), label: z.string() })).default([]),
  }),
});

export const collections = { projects };
