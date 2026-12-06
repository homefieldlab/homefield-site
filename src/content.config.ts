import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

// Writing: essays, playbooks, field notes, build notes and conversations. One Markdown file each in src/content/writing/.
// The file name becomes the URL: my-piece.md is published at /writing/my-piece.
const writing = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),            // meta description for search and sharing
    summary: z.string(),                // one or two sentences shown in lists
    kind: z.enum(['Essay', 'Playbook', 'Field note', 'Build note', 'Conversation']),
    pillar: z.enum(['The shift', 'Product practice', 'AI at work', 'Inside the build']),
    series: z.string().optional(),      // e.g. "Product practice for sports"; a series shows on the homepage once it has 3 published pieces
    seriesLabel: z.string().optional(), // short label on the series cover, e.g. "MVP"
    author: z.string().default('Kristin Adams'),
    date: z.coerce.date(),
    featured: z.boolean().default(false), // the newest featured piece leads the homepage
    draft: z.boolean().default(false),    // drafts show only on preview links (with a Draft tag), never on the live site
    cta: z
      .object({ heading: z.string(), body: z.string(), label: z.string(), href: z.string() })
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

export const collections = { writing, resources };
