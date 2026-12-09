import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { EmergencyNote, SafetyNotes } from "@/components/assistants/SafetyNotes";
import { ToolCard } from "@/components/assistants/ToolCard";
import { PostCover } from "@/components/blog/PostCover";
import { CategoryTag, PostMetaLine } from "@/components/blog/PostMetaLine";
import { Reveal } from "@/components/ui/Reveal";
import { assistants } from "@/data/assistants";
import { getAllPosts, getFeaturedPost } from "@/lib/blog";
import { pageMeta, site, siteUrl } from "@/lib/site";

export const metadata = {
  ...pageMeta({ title: site.toolsTitle, description: site.description, path: "/" }),
  title: { absolute: `${site.name} — ${site.toolsTitle}` },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: `${siteUrl}/`,
  logo: `${siteUrl}${site.logo.full}`,
  description: site.description,
  founder: { "@type": "Person", name: site.founder.name, url: site.founder.linkedin, sameAs: [site.founder.linkedin] },
};

export default function HomePage() {
  const featured = getFeaturedPost();
  const posts = [featured, ...getAllPosts().filter((p) => p.slug !== featured.slug)].slice(0, 3);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* ----------------------------------------------------- Tool hub */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div
          className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_0%,black,transparent_70%)]"
          aria-hidden="true"
        />
        <div className="container-x relative pt-5 pb-14 md:pt-9 lg:pb-20">
          <div className="hidden sm:block">
            <p className="kicker">{site.tagline}</p>
          </div>
          <h1
            id="hero-title"
            className="text-[clamp(2.1rem,1.3rem+2.8vw,3.5rem)] leading-[1.02] font-medium tracking-[-0.04em] sm:mt-4 md:mt-5"
          >
            What can we help you <span className="text-gradient">understand?</span>
          </h1>
          <div className="mt-4 grid gap-4 md:mt-5 lg:grid-cols-12 lg:items-center lg:gap-10">
            <p className="text-slate max-w-xl leading-relaxed sm:text-[1.05rem] md:text-lg lg:col-span-7">
              Choose an AI assistant to explore health questions and prepare for conversations with healthcare
              professionals.
            </p>
            <EmergencyNote className="lg:col-span-5" />
          </div>

          <div
            className="mt-6 grid gap-4 sm:gap-5 md:mt-8 lg:grid-cols-2 lg:items-start"
            aria-label="AI health assistants"
            role="group"
          >
            {assistants.map((a) => (
              <ToolCard key={a.id} assistant={a} />
            ))}
          </div>

          <SafetyNotes className="mt-5" />
        </div>
      </section>

      {/* ----------------------------------------------------- Research */}
      <section className="border-line border-t bg-white py-14 md:py-20" aria-labelledby="research-title">
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
            <div>
              <p className="kicker">Research &amp; insights</p>
              <h2 id="research-title" className="mt-4 text-[length:var(--text-2xl)] font-medium">
                Writing on healthcare access
              </h2>
            </div>
            <Link href="/blog/" className="link-arrow text-teal-deep">
              <span className="link-underline">All articles</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-8 grid gap-x-8 gap-y-6 md:grid-cols-3">
            {posts.map((post, i) => (
              <Reveal
                as="li"
                key={post.slug}
                delay={i * 80}
                className="group border-line relative grid grid-cols-[1fr_5.5rem] gap-4 border-t pt-5 md:grid-cols-1"
              >
                <div className="md:order-2">
                  <CategoryTag category={post.category} />
                  <h3 className="mt-2 text-lg leading-snug font-medium">
                    <Link
                      href={`/blog/${post.slug}/`}
                      className="group-hover:text-teal transition-colors after:absolute after:inset-0"
                    >
                      {post.title}
                    </Link>
                  </h3>
                  <PostMetaLine post={post} showAuthor={false} className="mt-2" />
                </div>
                <div className="aspect-square overflow-hidden rounded-[var(--radius)] md:order-1 md:aspect-[2/1]">
                  <PostCover
                    post={post}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                  />
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* -------------------------------------------------------- About */}
      <section className="container-x py-10 md:py-12" aria-label="About HealthHubUs">
        <p className="text-slate flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-baseline sm:gap-x-4">
          <span>{site.name} is a founder-led initiative making health information easier to understand.</span>
          <Link href="/about/" className="link-arrow text-ink">
            <span className="link-underline">About us</span>
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </section>
    </>
  );
}
