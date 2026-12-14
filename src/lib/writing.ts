import { getCollection, type CollectionEntry } from 'astro:content';

export type Piece = CollectionEntry<'writing'>;

// Drafts show on local dev and on Vercel preview links (the staging site), never on the live site.
export const showDrafts =
  import.meta.env.DEV || process.env.VERCEL_ENV === 'preview' || process.env.SHOW_DRAFTS === '1';

export async function getWriting(): Promise<Piece[]> {
  const all = await getCollection('writing', ({ data }) => showDrafts || !data.draft);
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function readingTime(body: string | undefined): number {
  const words = (body ?? '').trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 230));
}

export function metaLine(p: Piece): string {
  const mins = readingTime(p.body);
  return p.data.draft ? p.data.kind : `${p.data.kind} · ${mins} min read`;
}

export function formatDate(d: Date): string {
  return d.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric', timeZone: 'UTC' });
}
