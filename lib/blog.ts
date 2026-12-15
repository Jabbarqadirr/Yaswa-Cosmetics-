import "server-only";
import fs from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

const DIR = path.join(process.cwd(), "content", "blog");

export interface PostMeta {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  cover: string;
  category: string;
  author: string;
  readingTime: number;
}

export interface Post extends PostMeta {
  content: string;
}

function readingTime(text: string) {
  return Math.max(1, Math.round(text.split(/\s+/).length / 220));
}

async function readPost(file: string): Promise<Post> {
  const raw = await fs.readFile(path.join(DIR, file), "utf8");
  const { data, content } = matter(raw);
  return {
    slug: file.replace(/\.mdx?$/, ""),
    title: String(data.title),
    excerpt: String(data.excerpt ?? ""),
    date: String(data.date),
    cover: String(data.cover ?? "/images/blog/cover-1.webp"),
    category: String(data.category ?? "Beauty"),
    author: String(data.author ?? "Yaswa Team"),
    readingTime: readingTime(content),
    content,
  };
}

export async function getPosts(): Promise<PostMeta[]> {
  const files = (await fs.readdir(DIR)).filter((f) => /\.mdx?$/.test(f));
  const posts = await Promise.all(files.map(readPost));
  return posts
    .map(({ content: _c, ...meta }) => meta)
    .sort((a, b) => +new Date(b.date) - +new Date(a.date));
}

export async function getPost(slug: string): Promise<Post | null> {
  if (!/^[a-z0-9-]+$/.test(slug)) return null;
  try {
    return await readPost(`${slug}.mdx`);
  } catch {
    return null;
  }
}

export const formatDate = (d: string) =>
  new Date(d).toLocaleDateString("en-PK", { day: "numeric", month: "long", year: "numeric" });
