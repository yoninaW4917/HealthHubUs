import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkRehype from "remark-rehype";
import rehypeSlug from "rehype-slug";
import rehypeStringify from "rehype-stringify";
import type { Element, Root } from "hast";
import { toString } from "hast-util-to-string";
import { visit } from "unist-util-visit";
import type { CoverArtVariant } from "@/components/graphics/CoverArt";

const CONTENT_DIR = path.join(process.cwd(), "src/content/blog");
const WORDS_PER_MINUTE = 230;

export type PostMeta = {
  slug: string;
  title: string;
  author: string;
  date: string;
  description: string;
  category: string;
  cover?: string;
  coverAlt?: string;
  coverArt?: CoverArtVariant;
  featured: boolean;
  readingMinutes: number;
};

export type TocItem = { id: string; text: string };

export type Post = PostMeta & { html: string; toc: TocItem[] };

type Frontmatter = Partial<Omit<PostMeta, "readingMinutes">>;

function readFiles() {
  return fs
    .readdirSync(CONTENT_DIR)
    .filter((f) => /\.mdx?$/.test(f))
    .map((file) => {
      const raw = fs.readFileSync(path.join(CONTENT_DIR, file), "utf8");
      const { data, content } = matter(raw);
      return { file, data: data as Frontmatter, content };
    });
}

function toMeta(file: string, data: Frontmatter, content: string): PostMeta {
  const required = ["title", "author", "date", "description"] as const;
  for (const key of required) {
    if (!data[key]) throw new Error(`${file}: missing frontmatter field "${key}"`);
  }
  const words = content.split(/\s+/).filter(Boolean).length;
  return {
    slug: data.slug ?? file.replace(/\.mdx?$/, ""),
    title: data.title!,
    author: data.author!,
    date: String(data.date),
    description: data.description!,
    category: data.category ?? "Article",
    cover: data.cover,
    coverAlt: data.coverAlt,
    coverArt: data.coverArt,
    featured: Boolean(data.featured),
    readingMinutes: Math.max(1, Math.round(words / WORDS_PER_MINUTE)),
  };
}

/** All posts, newest first. */
export function getAllPosts(): PostMeta[] {
  return readFiles()
    .map(({ file, data, content }) => toMeta(file, data, content))
    .sort((a, b) => (a.date < b.date ? 1 : -1));
}

export function getFeaturedPost(): PostMeta {
  const posts = getAllPosts();
  return posts.find((p) => p.featured) ?? posts[0];
}

export function getCategories(): string[] {
  return [...new Set(getAllPosts().map((p) => p.category))].sort();
}

/**
 * Rehype plugin: collects h2s for the table of contents, marks the
 * references list, and opens external links in a new tab.
 */
function rehypeArticle(toc: TocItem[]) {
  return () => (tree: Root) => {
    let inReferences = false;
    visit(tree, "element", (node: Element) => {
      if (node.tagName === "h2") {
        const text = toString(node).trim();
        const id = String(node.properties?.id ?? "");
        if (id) toc.push({ id, text });
        inReferences = /references|works cited|sources/i.test(text);
      }
      if (inReferences && (node.tagName === "ol" || node.tagName === "ul")) {
        node.properties = { ...node.properties, className: ["references"] };
      }
      if (node.tagName === "a") {
        const href = String(node.properties?.href ?? "");
        if (/^https?:\/\//.test(href)) {
          node.properties = { ...node.properties, target: "_blank", rel: ["noopener", "noreferrer"] };
        }
      }
      if (node.tagName === "table") {
        node.properties = { ...node.properties, className: ["table"] };
      }
    });
  };
}

export async function getPost(slug: string): Promise<Post | undefined> {
  const entry = readFiles().find(({ file, data }) => (data.slug ?? file.replace(/\.mdx?$/, "")) === slug);
  if (!entry) return undefined;
  const meta = toMeta(entry.file, entry.data, entry.content);
  const toc: TocItem[] = [];
  const html = String(
    await unified()
      .use(remarkParse)
      .use(remarkGfm)
      .use(remarkRehype)
      .use(rehypeSlug)
      .use(rehypeArticle(toc))
      .use(rehypeStringify)
      .process(entry.content),
  );
  return { ...meta, html, toc };
}

export function getRelatedPosts(slug: string, limit = 2): PostMeta[] {
  const posts = getAllPosts();
  const current = posts.find((p) => p.slug === slug);
  return posts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => Number(b.category === current?.category) - Number(a.category === current?.category))
    .slice(0, limit);
}

export function formatDate(date: string, style: "long" | "short" = "long"): string {
  const d = new Date(`${date}T12:00:00Z`);
  return d.toLocaleDateString("en-CA", {
    year: "numeric",
    month: style === "long" ? "long" : "short",
    day: "numeric",
    timeZone: "UTC",
  });
}
