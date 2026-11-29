import type { CollectionEntry } from 'astro:content';
import { slugifyTag } from './tags';

export function getCategoryArchives(posts: CollectionEntry<'blog'>[]) {
  const archives = new Map<string, { name: string; posts: CollectionEntry<'blog'>[] }>();
  const published = posts
    .filter((post) => !post.data.draft)
    .sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());

  for (const post of published) {
    for (const name of post.data.categories) {
      const slug = slugifyTag(name);
      const archive = archives.get(slug);
      if (archive) archive.posts.push(post);
      else archives.set(slug, { name, posts: [post] });
    }
  }

  return [...archives]
    .map(([slug, archive]) => ({ slug, ...archive }))
    .sort((a, b) => a.name.localeCompare(b.name, 'zh-CN'));
}
