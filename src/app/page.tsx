import Link from "next/link";
import { ArrowRight, BookOpenText, Compass, Route, ShieldCheck } from "lucide-react";
import { AssistantPanel } from "@/components/assistants/AssistantPanel";
import { PostCover } from "@/components/blog/PostCover";
import { CategoryTag, PostMetaLine } from "@/components/blog/PostMetaLine";
import { HeroNetwork } from "@/components/graphics/HeroNetwork";
import { Reveal } from "@/components/ui/Reveal";
import { assistants } from "@/data/assistants";
import { getAllPosts, getFeaturedPost } from "@/lib/blog";
import { asset, pageMeta, site } from "@/lib/site";

export const metadata = {
  ...pageMeta({ title: site.tagline, description: site.description, path: "/" }),
  title: { absolute: `${site.name} — ${site.tagline}` },
};

const principles = [
  {
    icon: Compass,
    title: "Accessible information",
    body: "Clear, plain-language health information should be easy to reach, wherever you are.",
  },
  {
    icon: BookOpenText,
    title: "Health literacy",
    body: "Understanding your symptoms helps you ask sharper questions and take part in your own care.",
  },
  {
    icon: ShieldCheck,
    title: "Responsible AI",
    body: "AI should inform and guide, be open about its limits, and never stand in for a clinician.",
  },
  {
    icon: Route,
    title: "Navigating uncertainty",
    body: "When it is unclear where to turn, a structured first step helps keep care from being delayed.",
  },
];

export default function HomePage() {
  const featured = getFeaturedPost();
  const others = getAllPosts()
    .filter((p) => p.slug !== featured.slug)
    .slice(0, 2);

  return (
    <>
      {/* ------------------------------------------------------------ Hero */}
      <section className="relative overflow-hidden" aria-labelledby="hero-title">
        <div
          className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_70%_40%,black,transparent_75%)]"
          aria-hidden="true"
        />
        <div className="container-x relative grid items-center gap-y-4 pt-10 pb-14 md:pt-16 lg:grid-cols-12 lg:pb-20">
          <div className="relative z-10 lg:col-span-7">
            <p className="kicker">Health information · AI · Research</p>
            <h1
              id="hero-title"
              className="mt-6 text-[length:var(--text-display)] leading-[0.96] font-medium tracking-[-0.045em]"
            >
              Better health begins with better <span className="text-gradient">questions.</span>
            </h1>
            <p className="text-slate mt-7 max-w-[34rem] text-lg leading-relaxed md:text-xl">
              Making health information more accessible through artificial intelligence, research, and thoughtful
              technology.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href="/assistants/" className="btn btn-primary">
                Explore AI Assistants
                <ArrowRight className="arrow-right" size={18} aria-hidden="true" />
              </Link>
              <Link href="/about/" className="btn btn-ghost">
                Discover Our Mission
              </Link>
            </div>
          </div>
          <div className="relative lg:col-span-5 lg:-mr-16 lg:-ml-10">
            <HeroNetwork className="mx-auto h-auto w-full max-w-[38rem]" />
          </div>
        </div>

        {/* editorial index strip */}
        <nav aria-label="Highlights" className="container-x relative pb-6">
          <ol className="border-line grid border-t sm:grid-cols-2 lg:grid-cols-4">
            {[
              { n: "01", t: "NeuroRisk", d: "Brain health screener", href: "/assistants/#neurorisk" },
              { n: "02", t: "MediQuery", d: "Everyday health guide", href: "/assistants/#mediquery" },
              { n: "03", t: "The Blog", d: "Research & essays on access", href: "/blog/" },
              { n: "04", t: "About", d: "A founder-led initiative", href: "/about/" },
            ].map((item) => (
              <li key={item.n} className="border-line border-b lg:border-b-0 lg:[&:not(:last-child)]:border-r">
                <Link href={item.href} className="group flex items-baseline gap-4 px-1 py-5 lg:px-5">
                  <span className="font-display text-slate text-xs tracking-[0.16em]">{item.n}</span>
                  <span>
                    <span className="font-display text-ink group-hover:text-teal block text-lg font-medium transition-colors">
                      {item.t}
                    </span>
                    <span className="text-slate block text-sm">{item.d}</span>
                  </span>
                  <ArrowRight
                    size={16}
                    aria-hidden="true"
                    className="text-slate ml-auto self-center opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                  />
                </Link>
              </li>
            ))}
          </ol>
        </nav>
      </section>

      {/* ------------------------------------------------------ Assistants */}
      <section className="section pt-[calc(var(--space-section)*0.7)]" aria-labelledby="assistants-title">
        <div className="container-x">
          <Reveal className="grid gap-6 md:grid-cols-12 md:items-end">
            <div className="md:col-span-7">
              <p className="kicker">01 — AI Assistants</p>
              <h2 id="assistants-title" className="mt-5 text-[length:var(--text-3xl)] font-medium">
                Two assistants, built to help you ask better questions.
              </h2>
            </div>
            <p className="text-slate text-lg leading-relaxed md:col-span-5">
              Each is a custom GPT that opens on ChatGPT. They offer information and structure, not diagnoses, so the
              conversation with your clinician starts on firmer ground.
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <AssistantPanel assistant={assistants[0]} className="h-full" />
            </Reveal>
            <Reveal className="lg:col-span-5 lg:mt-24" delay={120}>
              <AssistantPanel assistant={assistants[1]} className="h-full" />
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------- Mission */}
      <section
        className="section border-line relative overflow-hidden border-y bg-white"
        aria-labelledby="mission-title"
      >
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="kicker">02 — Why we exist</p>
            <h2 id="mission-title" className="mt-5 text-[length:var(--text-2xl)] font-medium">
              Our mission
            </h2>
            <Link href="/about/" className="link-arrow text-teal mt-6">
              <span className="link-underline">Discover our mission</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={100}>
            <blockquote className="relative">
              <p className="text-ink font-serif text-[clamp(1.75rem,1.2rem+2.2vw,3rem)] leading-[1.18] tracking-[-0.01em]">
                “Too many people are left in the dark about their symptoms.{" "}
                <span className="text-slate">We’ve seen firsthand how that uncertainty delays care.”</span>
              </p>
              <footer className="font-display text-slate mt-6 text-sm">From the HealthHubUs mission</footer>
            </blockquote>
          </Reveal>
        </div>

        <div className="container-x mt-16">
          <ul className="border-line bg-line grid gap-px overflow-hidden rounded-[var(--radius)] border sm:grid-cols-2 lg:grid-cols-4">
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 80} className="bg-white p-7">
                <p.icon size={22} strokeWidth={1.5} className="text-teal" aria-hidden="true" />
                <h3 className="mt-8 text-lg font-medium">{p.title}</h3>
                <p className="text-slate mt-2 text-[0.95rem] leading-relaxed">{p.body}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------ Blog */}
      <section className="section" aria-labelledby="blog-title">
        <div className="container-x">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="kicker">03 — From the blog</p>
              <h2 id="blog-title" className="mt-5 max-w-2xl text-[length:var(--text-3xl)] font-medium">
                Research and reflections on access to care.
              </h2>
            </div>
            <Link href="/blog/" className="btn btn-ghost">
              Explore the Blog
              <ArrowRight className="arrow-right" size={18} aria-hidden="true" />
            </Link>
          </Reveal>

          <div className="mt-14 grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal as="article" className="group relative lg:col-span-7">
              <div className="bg-ink aspect-[16/10] overflow-hidden rounded-[var(--radius-lg)]">
                <PostCover
                  post={featured}
                  tone="dark"
                  className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
              </div>
              <div className="mt-6">
                <CategoryTag category={featured.category} />
                <h3 className="mt-3 text-[length:var(--text-2xl)] font-medium">
                  <Link href={`/blog/${featured.slug}/`} className="after:absolute after:inset-0">
                    <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 group-hover:bg-[length:100%_1px]">
                      {featured.title}
                    </span>
                  </Link>
                </h3>
                <p className="text-slate mt-3 line-clamp-2 max-w-2xl">{featured.description}</p>
                <PostMetaLine post={featured} className="mt-4" />
              </div>
            </Reveal>

            <div className="divide-line border-line flex flex-col divide-y border-y lg:col-span-5">
              {others.map((post, i) => (
                <Reveal
                  as="article"
                  key={post.slug}
                  delay={i * 100}
                  className="group relative grid grid-cols-[1fr_7.5rem] gap-5 py-7 sm:grid-cols-[1fr_10rem]"
                >
                  <div>
                    <CategoryTag category={post.category} />
                    <h3 className="mt-2.5 text-xl leading-snug font-medium">
                      <Link
                        href={`/blog/${post.slug}/`}
                        className="group-hover:text-teal transition-colors after:absolute after:inset-0"
                      >
                        {post.title}
                      </Link>
                    </h3>
                    <p className="text-slate mt-2 line-clamp-2 text-sm">{post.description}</p>
                    <PostMetaLine post={post} showAuthor={false} className="mt-3" />
                  </div>
                  <div className="aspect-square overflow-hidden rounded-[var(--radius)]">
                    <PostCover
                      post={post}
                      className="transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------------- About */}
      <section className="pb-[var(--space-section)]" aria-labelledby="about-title">
        <div className="container-x">
          <Reveal className="bg-mint-soft relative overflow-hidden rounded-[var(--radius-lg)]">
            <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
            <div className="relative grid items-center gap-10 p-8 sm:p-12 md:grid-cols-12 lg:p-16">
              <div className="md:col-span-4">
                <div className="relative mx-auto aspect-square w-44 sm:w-56">
                  <div
                    className="absolute -inset-2 rounded-full bg-[image:var(--spectrum)] opacity-90"
                    aria-hidden="true"
                  />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(site.founder.portrait)}
                    alt={`Portrait of ${site.founder.name}`}
                    width={275}
                    height={262}
                    loading="lazy"
                    className="border-mint-soft relative h-full w-full rounded-full border-4 object-cover"
                  />
                </div>
              </div>
              <div className="md:col-span-8">
                <p className="kicker">04 — About</p>
                <h2 id="about-title" className="mt-5 text-[length:var(--text-2xl)] font-medium">
                  A founder-led initiative, started from a personal place.
                </h2>
                <p className="text-slate mt-4 max-w-2xl text-lg leading-relaxed">
                  HealthHubUs was founded by {site.founder.name} after seeing firsthand how long waits and unanswered
                  questions shape a family’s experience of care. Today it brings together AI assistants and writing on
                  healthcare access.
                </p>
                <Link href="/about/" className="link-arrow text-teal mt-7">
                  <span className="link-underline">Meet the founder</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
