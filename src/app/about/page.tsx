import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CoverArt } from "@/components/graphics/CoverArt";
import { Reveal } from "@/components/ui/Reveal";
import { asset, pageMeta, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "About Us",
  description:
    "HealthHubUs is a founder-led initiative at the intersection of healthcare, artificial intelligence and technology, focused on accessible health information.",
  path: "/about/",
});

const approach = [
  {
    n: "01",
    t: "Start with the question",
    d: "Most uncertainty begins with a simple question nobody has answered yet. We design for that first moment.",
  },
  {
    n: "02",
    t: "Guide, don’t diagnose",
    d: "Our assistants help people organize symptoms and understand options. Decisions about care belong with qualified professionals.",
  },
  {
    n: "03",
    t: "Be clear about limits",
    d: "Every tool states what it can and cannot do, and points to emergency help when it matters.",
  },
  {
    n: "04",
    t: "Ground it in research",
    d: "Our writing examines how Canada’s healthcare system works, where access breaks down, and how technology could help.",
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
        <div className="container-x relative grid gap-10 pt-14 pb-20 md:pt-20 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="kicker">About HealthHubUs</p>
            <h1
              id="page-title"
              className="mt-6 text-[clamp(2.6rem,1.6rem+4vw,5rem)] leading-[0.98] font-medium tracking-[-0.04em]"
            >
              Accessible healthcare starts with the right information at the right time.
            </h1>
          </div>
          <div className="self-end lg:col-span-4">
            <p className="text-slate text-lg leading-relaxed">
              A founder-led initiative at the intersection of healthcare, artificial intelligence, and technology.
            </p>
          </div>
        </div>
      </section>

      {/* Mission */}
      <section id="mission" className="border-line border-t" aria-labelledby="mission-title">
        <div className="container-x grid gap-10 py-20 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="kicker">Our Mission</p>
          </Reveal>
          <Reveal className="lg:col-span-8" delay={60}>
            <h2 id="mission-title" className="sr-only">
              Our Mission
            </h2>
            <p className="text-ink font-serif text-[clamp(1.5rem,1.15rem+1.4vw,2.25rem)] leading-[1.3]">
              At HealthHubUs, we believe that accessible healthcare starts with the right information at the right time.
              Our work bridges the gap between everyday health concerns and expert guidance — helping people move
              through their health journey with clarity, compassion, and trust.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why */}
      <section className="on-dark bg-ink-deep relative overflow-hidden text-white" aria-labelledby="why-title">
        <div className="dot-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="container-x relative grid gap-12 py-24 lg:grid-cols-12">
          <Reveal className="lg:col-span-4">
            <p className="kicker !text-white/55">Why HealthHubUs Was Created</p>
            <h2 id="why-title" className="mt-5 text-[length:var(--text-2xl)] font-medium">
              From a personal place.
            </h2>
          </Reveal>
          <Reveal className="space-y-6 text-lg leading-relaxed text-white/75 lg:col-span-7 lg:col-start-6" delay={60}>
            <p>
              HealthHubUs was created from a personal place — with the goal of addressing a silent, overlooked problem:
              too many people are left in the dark about their symptoms. Whether it’s confusion, fear, or simply not
              knowing where to turn, we’ve seen firsthand how that uncertainty delays care.
            </p>
            <p>
              Our assistants are here to support awareness, offer guidance, and most importantly, empower people to ask
              the right questions before it’s too late.
            </p>
            <Link href="/blog/seventeen-months-of-waiting/" className="link-arrow text-cyan !mt-10">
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
          <ol className="mt-14 grid gap-x-10 gap-y-12 md:grid-cols-2 lg:grid-cols-4">
            {approach.map((a, i) => (
              <Reveal as="li" key={a.n} delay={i * 80} className="border-ink border-t pt-5">
                <span className="font-display text-gradient text-sm tracking-[0.16em]">{a.n}</span>
                <h3 className="mt-6 text-xl font-medium">{a.t}</h3>
                <p className="text-slate mt-3 leading-relaxed">{a.d}</p>
              </Reveal>
            ))}
          </ol>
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
                  Yonina founded HealthHubUs and developed its AI assistants, NeuroRisk and MediQuery. The interest in
                  healthcare access is personal: a family’s seventeen-month wait for answers shaped how Yonina thinks
                  about the cost of uncertainty.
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
        <div className="container-x relative py-24 text-center">
          <Reveal>
            <p className="kicker justify-center">Our Vision</p>
            <h2 id="vision-title" className="mx-auto mt-6 max-w-4xl text-[length:var(--text-3xl)] font-medium">
              A future where no one is left in the dark about their health — and where technology helps people reach
              care sooner, not replace it.
            </h2>
            <div className="mt-10 flex flex-wrap justify-center gap-3">
              <Link href="/assistants/" className="btn btn-primary">
                Explore AI Assistants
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
