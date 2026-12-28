import { getBlogPostBySlug, getBlogPosts } from '@/lib/content';
import { PostMeta } from '@/components/Writing';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <header className="mb-10 sm:text-center">
        <PostMeta post={post} />
        <h1 className="headline mt-5">{post.title}</h1>
        {post.coverImage && (
          <img src={post.coverImage} alt={post.coverAlt} className="mx-auto mt-8 sm:mt-10 w-full max-w-[44rem] h-auto grayscale" />
        )}
      </header>
      <div className="prose-custom">
        <ReactMarkdown>{post.content}</ReactMarkdown>
      </div>
      <footer className="mx-auto max-w-[42rem] mt-12 pt-6 border-t">
        <Link href="/blog" className="ink-link text-sm">← Back to blog</Link>
      </footer>
    </article>
  );
}
