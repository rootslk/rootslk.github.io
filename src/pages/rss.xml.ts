import rss from '@astrojs/rss';
import { getPublishedPosts } from '../lib/posts';
import type { APIContext } from 'astro';
export async function GET(context: APIContext) {
  return rss({
    title: 'RootSLK Engineering Notes',
    description: 'Software architecture, practical engineering and AI-assisted development.',
    site: context.site!,
    items: (await getPublishedPosts()).map(post => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: `/blog/${post.id}/`,
    })),
    customData: '<language>en</language>',
  });
}
