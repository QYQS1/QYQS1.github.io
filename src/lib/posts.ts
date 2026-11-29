import type { CollectionEntry } from 'astro:content';
import { SITE_LANGUAGE } from './site';

// Route slug for a post: its file id without the markdown extension.
// Used everywhere a /blog/<slug>/ URL is built, so the rule lives once.
export function postSlug(post: CollectionEntry<'blog'>): string {
  return post.id.replace(/\.(md|mdx)$/i, '');
}

export function formatPostDate(date: Date): string {
  return date.toLocaleDateString(SITE_LANGUAGE, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  });
}
