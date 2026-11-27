import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Field Notes: essays and points of view. One Markdown file per note in src/content/field-notes/.
const fieldNotes = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/field-notes' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),          // meta description for search and sharing
    summary: z.string(),              // short teaser shown on the Field Notes list
    tag: z.string(),                  // small red label above the title
    date: z.coerce.date(),            // publish date, newest shows first
    byline: z.string().default('Kristin Adams, founder of Homefield Lab'),
    ogTitle: z.string().optional(),
    ogDescription: z.string().optional(),
    draft: z.boolean().default(false), // true keeps it off the live site
    cta: z
      .object({
        eyebrow: z.string(),
        heading: z.string(),
        body: z.string(),
        label: z.string(),
        href: z.string(),
      })
      .optional(),
  }),
});

// Resources: free guides, templates and AI skills. One Markdown file per resource in src/content/resources/.
const resources = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/resources' }),
  schema: z.object({
    title: z.string(),                // outcome in the title, e.g. "How to audit your social tech stack and find what to cut"
    description: z.string(),
    summary: z.string(),
    kind: z.enum(['Guide', 'Skill', 'Template', 'Worksheet']),
    date: z.coerce.date(),
    order: z.number().default(100),   // lower numbers show first
    draft: z.boolean().default(true), // resources start hidden until you flip this to false
    gated: z.boolean().default(true), // true: email signup unlocks the download (wired up in Phase 2)
    download: z.string().optional(),  // file in /public/downloads/ once it exists
  }),
});

export const collections = { 'field-notes': fieldNotes, resources };
