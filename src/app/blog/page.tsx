import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { BlogExplorer } from "@/components/blog/BlogExplorer";
import { PostCover } from "@/components/blog/PostCover";
import { CategoryTag, PostMetaLine } from "@/components/blog/PostMetaLine";
import { Reveal } from "@/components/ui/Reveal";
import { formatDate, getAllPosts, getCategories, getFeaturedPost } from "@/lib/blog";
import { pageMeta } from "@/lib/site";

export const metadata = pageMeta({
  title: "Blog",
  description:
    "Research, policy analysis and personal essays on Canadian healthcare, access to care, and the role of technology and AI.",
  path: "/blog/",
});

export default function BlogPage() {
  const featured = getFeaturedPost();
  const posts = getAllPosts();
  const items = posts.map((p) => ({
    ...p,
    dateLabel: formatDate(p.date, "short"),
    coverNode: <PostCover post={p} />,
  }));

  return (
    <>
      <section className="relative overflow-hidden" aria-labelledby="page-title">
        <div
          className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />
        <div className="container-x relative pt-14 pb-12 md:pt-20">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">Research &amp; insights</p>
              <h1
                id="page-title"
                className="mt-6 max-w-4xl text-[clamp(2.6rem,1.6rem+4vw,5rem)] leading-[0.98] font-medium tracking-[-0.04em]"
              >
                Notes on care, access{" "}
                <span className="text-teal font-serif font-normal tracking-[-0.02em] italic">&amp;</span> technology.
              </h1>
            </div>
            <p className="text-slate max-w-sm">
              Research, policy analysis and personal essays on Canadian healthcare — and what technology can do about
              the wait.
            </p>
          </div>
        </div>
      </section>

      {/* Featured */}
      <section className="container-x" aria-label="Featured article">
        <Reveal
          as="article"
          className="group bg-ink-deep relative grid overflow-hidden rounded-[var(--radius-lg)] text-white lg:grid-cols-12"
        >
          <div className="relative aspect-[16/10] lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]">
            <PostCover
              post={featured}
              tone="dark"
              className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
          <div className="on-dark relative flex flex-col p-8 sm:p-10 lg:col-span-5 lg:p-12">
            <p className="font-display text-xs tracking-[0.16em] text-white/55 uppercase">Featured</p>
            <div className="mt-6">
              <CategoryTag category={featured.category} tone="light" />
            </div>
            <h2 className="mt-3 text-[clamp(1.6rem,1.2rem+1.4vw,2.4rem)] leading-[1.08] font-medium">
              <Link href={`/blog/${featured.slug}/`} className="after:absolute after:inset-0">
                {featured.title}
              </Link>
            </h2>
            <p className="mt-4 line-clamp-3 text-white/70">{featured.description}</p>
            <div className="mt-auto pt-8">
              <PostMetaLine post={featured} className="!text-white/60 [&_span.text-ink]:!text-white" />
              <span className="link-arrow text-cyan mt-5">
                Read the article <ArrowRight size={16} aria-hidden="true" />
              </span>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="container-x section !pt-16" aria-label="All articles">
        <BlogExplorer posts={items} categories={getCategories()} />
      </section>
    </>
  );
}
