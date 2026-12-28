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
          <p className="max-w-2xl font-serif text-xl sm:text-2xl leading-relaxed sm:leading-relaxed text-neutral-700">
            {latest.excerpt}
          </p>
          <Link className="ink-link inline-block mt-7 text-sm font-medium" href={`/blog/${latest.slug}`}>
            Read the article →
          </Link>
        </article>
      )}
      <div className="flex justify-between items-center pb-4">
        <h2 className="kicker">{earlier.length ? 'Earlier writing' : 'Blog'}</h2>
        <Link className="text-sm hover:underline" href="/blog">All posts →</Link>
      </div>
      <PostList posts={earlier.slice(0, 3)} />
      <section className="border-t border-foreground mt-6 pt-10 grid sm:grid-cols-[1fr_3fr] gap-5">
        <h2 className="kicker sm:pt-2">About me</h2>
        <div className="space-y-4 font-serif text-lg leading-relaxed">
          <p>I build tools, lead teams, and write about the craft of software engineering.</p>
          <p>Currently focused on growing engineering teams and shipping <Link className="ink-link" href="/projects">side projects</Link> in the margins. When I’m not at a screen, I’m probably wild camping somewhere, shuffling Magic: The Gathering cards, or being ignored by my cat Annu.</p>
          <p>Like building things or want to talk tech? <a className="ink-link" href="mailto:gimenez.maxi@gmail.com">Let’s grab a coffee</a>.</p>
        </div>
      </section>
    </>
  );
}
