import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CoverArt } from "@/components/graphics/CoverArt";
import { HeroNetwork } from "@/components/graphics/HeroNetwork";
import { Reveal } from "@/components/ui/Reveal";
import { asset, pageMeta, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "HealthHubUs is a founder-led initiative making health information more accessible through AI assistants and research on healthcare access.",
  path: "/about/",
});

const approach = [
  {
    t: "Start with the question",
    d: "We design for the first moment of uncertainty, when a simple question hasn’t been answered yet.",
  },
  {
    t: "Guide, don’t diagnose",
    d: "Our assistants help organize symptoms and explain options. Care decisions belong with qualified professionals.",
  },
  {
    t: "Be clear about limits",
    d: "Every tool says what it can’t do and points to emergency help.",
  },
  {
    t: "Ground it in research",
    d: "Our writing examines where access to care breaks down in Canada, and how technology could help.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Intro */}
      <section className="relative overflow-hidden" aria-labelledby="page-title">
        <div
          className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />
        <div className="container-x relative grid items-center gap-8 pt-10 pb-14 md:pt-16 lg:grid-cols-12 lg:pb-16">
          <div className="lg:col-span-7">
            <p className="kicker">About HealthHubUs</p>
            <h1
              id="page-title"
              className="mt-6 text-[clamp(2.4rem,1.6rem+3.4vw,4.5rem)] leading-[0.98] font-medium tracking-[-0.04em]"
            >
              Accessible healthcare starts with the right information at the right time.
            </h1>
            <p className="text-slate mt-6 max-w-xl text-lg leading-relaxed">
              A founder-led initiative bringing AI assistants and research together, so people can understand their
              health and reach care sooner.
            </p>
          </div>
          <div className="lg:col-span-5 lg:-mr-10">
            <HeroNetwork className="mx-auto h-auto w-full max-w-sm lg:max-w-[32rem]" />
          </div>
        </div>
      </section>

      {/* Mission & origin */}
      <section
        id="mission"
        className="on-dark bg-ink-deep relative scroll-mt-20 overflow-hidden text-white"
        aria-labelledby="why-title"
      >
        <div className="dot-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-x relative grid gap-10 py-20 lg:grid-cols-12 lg:py-24">
          <Reveal className="lg:col-span-4">
            <p className="kicker !text-white/55">Our mission</p>
            <h2 id="why-title" className="mt-5 text-[length:var(--text-2xl)] font-medium">
              From a personal place.
            </h2>
          </Reveal>
          <Reveal className="space-y-6 text-lg leading-relaxed text-white/75 lg:col-span-7 lg:col-start-6" delay={60}>
            <p className="font-serif text-[clamp(1.35rem,1.1rem+1vw,1.85rem)] leading-[1.35] text-white">
              Too many people are left in the dark about their symptoms. We’ve seen firsthand how that uncertainty
              delays care.
            </p>
            <p>
              HealthHubUs bridges the gap between everyday health concerns and expert guidance. Our assistants support
              awareness and help people ask the right questions before it’s too late — with clarity, compassion, and
              trust.
            </p>
            <Link href="/blog/seventeen-months-of-waiting/" className="link-arrow text-cyan !mt-8">
              <span className="link-underline">Read: Seventeen Months of Waiting</span>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Approach */}
      <section className="section" aria-labelledby="approach-title">
        <div className="container-x">
          <Reveal>
            <p className="kicker">Our Approach</p>
            <h2 id="approach-title" className="mt-5 max-w-2xl text-[length:var(--text-3xl)] font-medium">
              Thoughtful technology, honest about its limits.
            </h2>
          </Reveal>
          <ul className="mt-12 grid gap-x-10 gap-y-10 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.t} delay={i * 80} className="relative pt-6">
                <span aria-hidden="true" className="spectrum-rule absolute inset-x-0 top-0 !h-px" />
                <h3 className="text-xl font-medium">{a.t}</h3>
                <p className="text-slate mt-3 leading-relaxed">{a.d}</p>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Founder */}
      <section id="founder" className="scroll-mt-20 pb-[var(--space-section)]" aria-labelledby="founder-title">
        <div className="container-x">
          <Reveal className="border-line relative grid overflow-hidden rounded-[var(--radius-lg)] border bg-white lg:grid-cols-12">
            <div className="bg-ink-deep relative min-h-[22rem] overflow-hidden lg:col-span-5">
              <CoverArt
                variant="network"
                seed="founder"
                tone="dark"
                className="absolute inset-0 h-full w-full opacity-70"
              />
              <div className="absolute inset-0 flex items-center justify-center p-10">
                <div className="relative aspect-square w-56 sm:w-64">
                  <div className="absolute -inset-[6px] rounded-full bg-[image:var(--spectrum)]" aria-hidden="true" />
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={asset(site.founder.portrait)}
                    alt={`Portrait of ${site.founder.name}`}
                    width={275}
                    height={262}
                    loading="lazy"
                    className="border-ink-deep relative h-full w-full rounded-full border-4 object-cover"
                  />
                </div>
              </div>
            </div>
            <div className="p-8 sm:p-12 lg:col-span-7 lg:p-14">
              <p className="kicker">Meet the Founder</p>
              <h2
                id="founder-title"
                className="mt-6 text-[clamp(2.2rem,1.6rem+2.4vw,3.5rem)] font-medium tracking-[-0.035em]"
              >
                {site.founder.name}
              </h2>
              <p className="font-display text-teal mt-2 text-lg">{site.founder.role}</p>
              <div className="text-slate mt-7 max-w-xl space-y-4 leading-relaxed">
                <p>
                  Yonina founded HealthHubUs and developed NeuroRisk and MediQuery. A family’s seventeen-month wait for
                  answers shaped how Yonina thinks about the cost of uncertainty.
                </p>
                <p>
                  Yonina writes about Canadian healthcare reform, technology and access to care, including a comparative
                  analysis of public healthcare systems published in the National High School Journal of Science.
                </p>
              </div>
              <a href={site.founder.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-ghost mt-9">
                Connect on LinkedIn
                <ArrowUpRight className="arrow-diag" size={18} aria-hidden="true" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision */}
      <section className="border-line bg-mint-soft relative overflow-hidden border-t" aria-labelledby="vision-title">
        <div className="dot-grid pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
        <div className="container-x relative py-20 text-center md:py-24">
          <Reveal>
            <p className="kicker justify-center">Our Vision</p>
            <h2 id="vision-title" className="mx-auto mt-6 max-w-4xl text-[length:var(--text-3xl)] font-medium">
              No one left in the dark about their health — with technology that helps people reach care sooner, not
              replace it.
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/" className="btn btn-primary">
                Use the health assistants
                <ArrowRight className="arrow-right" size={18} aria-hidden="true" />
              </Link>
              <Link href="/blog/" className="btn btn-ghost">
                Read the Blog
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
