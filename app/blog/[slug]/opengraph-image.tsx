import { getBlogPostBySlug, getBlogPosts } from '@/lib/content';
import { ogCard, ogSize } from '@/lib/og';
import { site } from '@/lib/site';
import { notFound } from 'next/navigation';

export const alt = 'Article title beside a pixel-art portrait of Maxi Gimenez';
export const size = ogSize;
export const contentType = 'image/png';

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const post = await getBlogPostBySlug((await params).slug);
  if (!post) notFound();
  return ogCard(post.title, [site.name, post.readingTime].filter(Boolean).join(' · '));
}
