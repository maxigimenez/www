import { PostList } from '@/components/Writing';
import { getBlogPosts } from '@/lib/content';

export default async function BlogPage() {
  const posts = await getBlogPosts();

  return (
    <>
      <h1 className="headline">Blog</h1>
      <p className="font-serif text-xl text-muted-foreground mt-4 mb-10">
        Writing about engineering, leadership, and building things.
      </p>
      <PostList posts={posts} />
    </>
  );
}
