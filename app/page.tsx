import type { Metadata } from 'next';
import Link from 'next/link';
import { getBlogPosts } from '@/lib/content';
import { JsonLd } from '@/components/JsonLd';
import { PostList, PostMeta } from '@/components/Writing';
import { person, site } from '@/lib/site';

export const metadata: Metadata = {
  alternates: { canonical: '/' },
  openGraph: { type: 'website', siteName: site.name, locale: 'en_US', url: '/' },
};

export default async function Index() {
  const [latest, ...earlier] = await getBlogPosts();

  return (
    <>
      <JsonLd
        data={{
          '@graph': [
            { '@type': 'WebSite', '@id': `${site.url}/#website`, name: site.name, url: site.url, description: site.description, publisher: { '@id': person['@id'] } },
            person,
          ],
        }}
      />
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
      <footer className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-foreground mt-6 pt-8">
        <p>
          Engineering Manager at{' '}
          <a className="group whitespace-nowrap font-medium" href="https://currents.dev" target="_blank" rel="noopener">
            <img src="/currents.svg" alt="" width={18} height={18} className="inline-block align-[-0.2em] mr-1.5" />
            <span className="ink-link group-hover:decoration-foreground">@Currents</span>
          </a>
        </p>
        <nav aria-label="Profiles" className="flex gap-5">
          <a className="ink-link" href="https://github.com/maxigimenez" target="_blank" rel="noopener">GitHub</a>
          <a className="ink-link" href="https://linkedin.com/in/maxigimenez" target="_blank" rel="noopener">LinkedIn</a>
        </nav>
      </footer>
    </>
  );
}
