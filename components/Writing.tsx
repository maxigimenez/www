import Image from 'next/image';
import Link from 'next/link';
import type { BlogPost } from '@/lib/content';

export function PostMeta({ post }: { post: BlogPost }) {
  return (
    <p className="text-sm text-muted-foreground">
      <time dateTime={post.date}>
        {new Date(post.date).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })}
      </time>
      {post.readingTime && <> · {post.readingTime}</>}
    </p>
  );
}

export function PostList({ posts }: { posts: BlogPost[] }) {
  return posts.map(post => (
    <article key={post.slug} className="border-t py-8">
      <Link href={`/blog/${post.slug}`} className="group flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:gap-10">
        <div className="max-w-2xl">
          <PostMeta post={post} />
          <h2 className="my-3 text-3xl sm:text-4xl text-balance group-hover:underline decoration-1 underline-offset-4">
            {post.title}
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground">{post.excerpt}</p>
        </div>
        {post.coverImage && (
          <Image
            className="w-full sm:w-48 h-auto aspect-4/3 object-cover"
            src={post.coverImage}
            alt={post.coverAlt}
            width={768}
            height={576}
            sizes="(min-width: 640px) 192px, 100vw"
          />
        )}
      </Link>
    </article>
  ));
}
