import type { Metadata } from 'next';
import { getBlogPostBySlug, getBlogPosts } from '@/lib/content';
import { JsonLd } from '@/components/JsonLd';
import { PostMeta } from '@/components/Writing';
import { person, site } from '@/lib/site';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';

export async function generateStaticParams() {
  const posts = await getBlogPosts();
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const post = await getBlogPostBySlug((await params).slug);
  if (!post) return {};

  const url = `/blog/${post.slug}`;
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: url },
    openGraph: {
      type: 'article',
      title: post.title,
      siteName: site.name,
      locale: 'en_US',
      url,
      publishedTime: post.date,
      authors: [site.url],
    },
  };
}

function MarkdownLink({ href, title, children }: React.ComponentProps<'a'>) {
  const external = /^https?:\/\//.test(href ?? '') && !href.startsWith(site.url);
  return <a href={href} title={title} {...(external && { target: '_blank', rel: 'noopener' })}>{children}</a>;
}

function MarkdownImage({ src, alt, title }: React.ComponentProps<'img'>) {
  return <img src={src} alt={alt} title={title} loading="lazy" />;
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  return (
    <article>
      <JsonLd
        data={{
          '@type': 'BlogPosting',
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          image: `${site.url}${post.coverImage ?? '/avatar-pixel.png'}`,
          mainEntityOfPage: `${site.url}/blog/${post.slug}`,
          author: person,
        }}
      />
      <header className="mb-6 sm:text-center">
        <PostMeta post={post} />
        <h1 className="headline mt-3">{post.title}</h1>
        {post.coverImage && (
          <img src={post.coverImage} alt={post.coverAlt} className="mx-auto mt-6 w-full max-w-[42rem] h-auto" />
        )}
      </header>
      <div className="prose-custom">
        <ReactMarkdown components={{ a: MarkdownLink, img: MarkdownImage }}>{post.content}</ReactMarkdown>
      </div>
      <footer className="mx-auto max-w-[42rem] mt-8 pt-5 border-t">
        <Link href="/" className="ink-link text-sm">← All posts</Link>
      </footer>
    </article>
  );
}
