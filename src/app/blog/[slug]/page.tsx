import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { ReadingProgress, ShareBar, TableOfContents } from "@/components/blog/ArticleTools";
import { PostCover } from "@/components/blog/PostCover";
import { CategoryTag, PostMetaLine } from "@/components/blog/PostMetaLine";
import { formatDate, getAllPosts, getPost, getRelatedPosts } from "@/lib/blog";
import { pageMeta, site, siteUrl } from "@/lib/site";

type Params = { slug: string };

export const dynamicParams = false;

export function generateStaticParams(): Params[] {
  return getAllPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) return {};
  const base = pageMeta({ title: post.title, description: post.description, path: `/blog/${post.slug}/` });
  return {
    ...base,
    authors: [{ name: post.author }],
    openGraph: { ...base.openGraph, type: "article", publishedTime: post.date, authors: [post.author] },
  };
}

export default async function ArticlePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = await getPost(slug);
  if (!post) notFound();

  const related = getRelatedPosts(post.slug);
  const url = `${siteUrl}/blog/${post.slug}/`;
  const showToc = post.toc.length >= 3;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author:
      post.author === site.founder.name
        ? { "@type": "Person", name: post.author, url: site.founder.linkedin, sameAs: [site.founder.linkedin] }
        : { "@type": post.author.includes("Team") ? "Organization" : "Person", name: post.author },
    publisher: { "@type": "Organization", name: site.name },
    mainEntityOfPage: url,
  };

  return (
    <>
      <ReadingProgress targetId="article-body" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <article>
        <header className="relative overflow-hidden">
          <div
            className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]"
            aria-hidden="true"
          />
          <div className="container-x relative pt-10 md:pt-14">
            <Link href="/blog/" className="link-arrow text-slate hover:text-ink text-sm">
              <ArrowLeft size={16} aria-hidden="true" /> <span className="link-underline">All articles</span>
            </Link>
            <div className="mt-10 max-w-4xl">
              <CategoryTag category={post.category} />
              <h1 className="mt-5 text-[clamp(2.1rem,1.4rem+3vw,4rem)] leading-[1.02] font-medium tracking-[-0.035em]">
                {post.title}
              </h1>
              <p className="text-slate mt-6 max-w-3xl font-serif text-xl leading-relaxed md:text-[1.35rem]">
                {post.description}
              </p>
              <div className="border-line mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-5 border-t pt-6">
                <div>
                  <p className="font-display font-medium">{post.author}</p>
                  <PostMetaLine post={post} showAuthor={false} className="mt-1" />
                </div>
                <ShareBar title={post.title} url={url} />
              </div>
            </div>
          </div>
          <div className="container-x mt-10">
            <div className="bg-mint-soft aspect-[16/7] overflow-hidden rounded-[var(--radius-lg)]">
              <PostCover post={post} />
            </div>
          </div>
        </header>

        <div className="container-x mt-14 grid gap-12 lg:grid-cols-12">
          {showToc && (
            <aside className="lg:col-span-3">
              <details className="group border-line rounded-[var(--radius)] border bg-white p-5 lg:hidden">
                <summary className="font-display cursor-pointer list-none text-sm font-medium marker:hidden">
                  <span className="flex items-center justify-between">
                    Contents
                    <ArrowRight size={16} aria-hidden="true" className="transition-transform group-open:rotate-90" />
                  </span>
                </summary>
                <ol className="text-slate mt-4 space-y-2 text-sm">
                  {post.toc.map((t) => (
                    <li key={t.id}>
                      <a href={`#${t.id}`} className="hover:text-ink">
                        {t.text}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
              <div className="sticky top-28 hidden lg:block">
                <TableOfContents items={post.toc} />
              </div>
            </aside>
          )}

          <div className={showToc ? "lg:col-span-9 xl:col-span-8" : "lg:col-span-8 lg:col-start-3"}>
            <div id="article-body" className="prose-article" dangerouslySetInnerHTML={{ __html: post.html }} />

            <footer className="border-line mt-16 flex flex-wrap items-center justify-between gap-6 border-t pt-8">
              <p className="text-slate text-sm">
                Published <time dateTime={post.date}>{formatDate(post.date)}</time> · {post.author}
              </p>
              <ShareBar title={post.title} url={url} />
            </footer>
          </div>
        </div>
      </article>

      {related.length > 0 && (
        <section className="section" aria-labelledby="related-title">
          <div className="container-x">
            <div className="border-ink flex flex-wrap items-end justify-between gap-4 border-t pt-8">
              <h2 id="related-title" className="text-[length:var(--text-2xl)] font-medium">
                Keep reading
              </h2>
              <Link href="/blog/" className="link-arrow text-teal">
                <ArrowLeft size={16} aria-hidden="true" /> <span className="link-underline">Back to the blog</span>
              </Link>
            </div>
            <div className="mt-10 grid gap-10 md:grid-cols-2">
              {related.map((r) => (
                <article key={r.slug} className="group relative">
                  <div className="aspect-[16/9] overflow-hidden rounded-[var(--radius)]">
                    <PostCover
                      post={r}
                      className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="mt-5">
                    <CategoryTag category={r.category} />
                    <h3 className="mt-2 text-xl leading-snug font-medium">
                      <Link
                        href={`/blog/${r.slug}/`}
                        className="group-hover:text-teal transition-colors after:absolute after:inset-0"
                      >
                        {r.title}
                      </Link>
                    </h3>
                    <PostMetaLine post={r} className="mt-3" />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
