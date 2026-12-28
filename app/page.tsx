import Link from 'next/link';
import { getBlogPosts } from '@/lib/content';
import { PostList, PostMeta } from '@/components/Writing';

export default async function Index() {
  const [latest, ...earlier] = await getBlogPosts();

  return (
    <>
      {latest && (
        <article className="mb-12 sm:mb-16">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
            <span className="kicker">Latest writing</span>
            <span className="hidden sm:block w-12 border-t border-foreground" />
            <PostMeta post={latest} />
          </div>
          <h1 className="headline my-6">
            <Link href={`/blog/${latest.slug}`} className="hover:text-primary-hover">{latest.title}</Link>
          </h1>
          <p className="max-w-2xl text-lg sm:text-xl leading-relaxed sm:leading-relaxed text-neutral-700">
            {latest.excerpt}
          </p>
          <Link className="ink-link inline-block mt-7 text-sm font-medium" href={`/blog/${latest.slug}`}>
            Read the article →
          </Link>
        </article>
      )}
      <PostList posts={earlier} />
      <footer className="border-t border-foreground mt-6 pt-8">
        <p className="max-w-2xl leading-relaxed">
          I’m Maxi, an engineering manager from Argentina living in Ireland. I build tools, lead teams and write about the craft of software engineering.
        </p>
        <p className="mt-4 text-sm text-muted-foreground">
          Find me on <a className="ink-link" href="https://github.com/maxigimenez">GitHub</a> or{' '}
          <a className="ink-link" href="https://linkedin.com/in/maxigimenez">LinkedIn</a>, or{' '}
          <a className="ink-link" href="mailto:gimenez.maxi@gmail.com">email me</a>.
        </p>
      </footer>
    </>
  );
}
