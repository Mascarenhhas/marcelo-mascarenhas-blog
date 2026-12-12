import fs from "fs";
import path from "path";
import matter from "gray-matter";

const postsDirectory = path.join(process.cwd(), "content", "posts");

export interface PostMeta {
  slug: string;
  title: string;
  date: string;
  tag: string;
  excerpt: string;
  spotifyId?: string;
}

export interface Post extends PostMeta {
  content: string;
}

export function getAllPosts(): PostMeta[] {
  if (!fs.existsSync(postsDirectory)) return [];

  const files = fs
    .readdirSync(postsDirectory)
    .filter((f) => f.endsWith(".mdx") || f.endsWith(".md"));

  const posts = files.map((fileName) => {
    const slug = fileName.replace(/\.mdx?$/, "");
    const fullPath = path.join(postsDirectory, fileName);
    const { data, content } = matter(fs.readFileSync(fullPath, "utf8"));

    return {
      slug,
      title: String(data.title || "Sem título"),
      date: String(data.date || "2026-12-11"),
      tag: String(data.tag || "Geral"),
      excerpt: String(
        data.excerpt || content.trim().slice(0, 150).replace(/[#*>_]/g, "") + "..."
      ),
      spotifyId: data.spotifyId ? String(data.spotifyId).trim() : undefined,
    };
  });

  return posts.sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getPostBySlug(slug: string): Post | null {
  const mdxPath = path.join(postsDirectory, `${slug}.mdx`);
  const mdPath = path.join(postsDirectory, `${slug}.md`);
  const filePath = fs.existsSync(mdxPath)
    ? mdxPath
    : fs.existsSync(mdPath)
    ? mdPath
    : null;

  if (!filePath) return null;

  const { data, content } = matter(fs.readFileSync(filePath, "utf8"));

  return {
    slug,
    title: String(data.title || "Sem título"),
    date: String(data.date || "2026-12-11"),
    tag: String(data.tag || "Geral"),
    excerpt: String(data.excerpt || ""),
    spotifyId: data.spotifyId ? String(data.spotifyId).trim() : undefined,
    content,
  };
}
