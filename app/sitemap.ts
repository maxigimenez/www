import type { MetadataRoute } from 'next';
import { getBlogPosts } from '@/lib/content';
import { site } from '@/lib/site';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const posts = await getBlogPosts();
  return [
    { url: site.url, lastModified: posts[0]?.date },
    ...posts.map(post => ({ url: `${site.url}/blog/${post.slug}`, lastModified: post.date })),
  ];
}
