import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';

const blogDirectory = path.join(process.cwd(), 'content', 'blog');

export async function getBlogPosts() {
  return fs.readdirSync(blogDirectory)
    .filter(name => name.endsWith('.md'))
    .map(name => readPost(path.basename(name, '.md')))
    .sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

export async function getBlogPostBySlug(slug: string) {
  if (path.basename(slug) !== slug || !fs.existsSync(path.join(blogDirectory, `${slug}.md`))) {
    return null;
  }
  return readPost(slug);
}

export type BlogPost = ReturnType<typeof readPost>;

function readPost(slug: string) {
  const { data, content } = matter.read(path.join(blogDirectory, `${slug}.md`));
  const cover = data.coverImage as string | undefined;

  return {
    slug,
    title: data.title,
    date: new Date(data.date).toISOString().slice(0, 10),
    excerpt: data.excerpt,
    readingTime: data.readingTime,
    coverImage: cover ? `/blog/${cover}${cover.includes('.') ? '' : '.jpg'}` : undefined,
    coverAlt: data.coverAlt ?? data.title,
    shareImage: data.shareImage as string | undefined,
    content,
  };
}
