import { AlertTriangle, ArrowUpRight, Lock, MessageCircleQuestion, Stethoscope } from "lucide-react";
import { ExternalNote, LaunchButton } from "@/components/assistants/LaunchButton";
import { MediGlyph, NeuroGlyph } from "@/components/graphics/AssistantGlyphs";
import { Reveal } from "@/components/ui/Reveal";
import { assistants, type Assistant } from "@/data/assistants";
import { pageMeta, site } from "@/lib/site";

export const metadata = pageMeta({
  title: "AI Assistants",
  description:
    "NeuroRisk and MediQuery are HealthHubUs’s custom GPTs on ChatGPT: informational assistants for exploring neurological and everyday health questions.",
  path: "/assistants/",
});

const steps = [
  {
    n: "1",
    t: "Choose an assistant",
    d: "NeuroRisk for neurological concerns, MediQuery for everyday health questions.",
  },
  { n: "2", t: "Continue on ChatGPT", d: "Each assistant opens as a custom GPT on chatgpt.com, in a new tab." },
  {
    n: "3",
    t: "Take it to a professional",
    d: "Use what you learn to prepare for a conversation with a qualified clinician.",
  },
];

export default function AssistantsPage() {
  return (
    <>
      <section className="relative overflow-hidden" aria-labelledby="page-title">
        <div
          className="dot-grid pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black,transparent)]"
          aria-hidden="true"
        />
        <div className="container-x relative pt-14 pb-16 md:pt-20">
          <p className="kicker">AI Assistants</p>
          <h1
            id="page-title"
            className="mt-6 max-w-4xl text-[clamp(2.6rem,1.6rem+4vw,5rem)] leading-[0.98] font-medium tracking-[-0.04em]"
          >
            Two assistants. <span className="text-gradient">One purpose:</span> better questions.
          </h1>
          <p className="text-slate mt-7 max-w-2xl text-lg leading-relaxed md:text-xl">
            NeuroRisk and MediQuery are custom GPTs created by HealthHubUs. They help you organize what you’re noticing
            and understand health information — so you know what to ask, and where to go next.
          </p>

          <ol className="border-line bg-line mt-14 grid gap-px overflow-hidden rounded-[var(--radius)] border md:grid-cols-3">
            {steps.map((s) => (
              <li key={s.n} className="bg-paper flex gap-5 p-6">
                <span className="font-display text-gradient text-3xl font-medium">{s.n}</span>
                <span>
                  <span className="font-display block font-medium">{s.t}</span>
                  <span className="text-slate mt-1 block text-sm leading-relaxed">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {assistants.map((a, i) => (
        <AssistantFeature key={a.id} assistant={a} flip={i % 2 === 1} />
      ))}

      <SafetySection />
    </>
  );
}

function AssistantFeature({ assistant, flip }: { assistant: Assistant; flip: boolean }) {
  const neuro = assistant.id === "neurorisk";
  const Glyph = neuro ? NeuroGlyph : MediGlyph;
  return (
    <section
      id={assistant.id}
      aria-labelledby={`${assistant.id}-heading`}
      className={`section relative scroll-mt-16 overflow-hidden ${neuro ? "on-dark bg-ink-deep text-white" : "bg-mint-soft"}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 ${neuro ? "dot-grid-dark" : "dot-grid opacity-60"}`}
        aria-hidden="true"
      />
      {neuro && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 -left-1/4 h-full w-3/4 bg-[radial-gradient(closest-side,rgb(91_42_134/0.45),transparent)]"
        />
      )}
      <div className="container-x relative grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* graphic + launch */}
        <Reveal className={`lg:col-span-5 ${flip ? "lg:order-2" : ""}`}>
          <div className="lg:sticky lg:top-28">
            <div className="font-display flex items-center justify-between text-xs tracking-[0.16em] uppercase">
              <span className={neuro ? "text-white/55" : "text-slate"}>{assistant.index} / Assistant</span>
              <span className={neuro ? "text-violet-light" : "text-teal"}>
                {neuro ? "Fig. 01 — Neural field" : "Fig. 02 — Paths to care"}
              </span>
            </div>
            <div
              className={`mt-6 rounded-[var(--radius-lg)] border p-6 ${neuro ? "border-white/10" : "border-line bg-white/60"}`}
            >
              <Glyph className="mx-auto h-auto w-full max-w-sm" />
            </div>
            <div className="mt-8 flex flex-col items-start gap-3">
              <LaunchButton
                assistant={assistant}
                variant={neuro ? "light" : "primary"}
                className="!min-h-[3.4rem] !px-7 !text-base"
              />
              <ExternalNote tone={neuro ? "light" : "dark"} />
            </div>
          </div>
        </Reveal>

        {/* copy */}
        <div className={`lg:col-span-7 ${flip ? "lg:order-1" : ""}`}>
          <Reveal>
            <h2
              id={`${assistant.id}-heading`}
              className="text-[clamp(3rem,2rem+4vw,5.5rem)] leading-[0.95] font-medium tracking-[-0.045em]"
            >
              {assistant.name}
            </h2>
            <p className={`font-display mt-3 text-xl ${neuro ? "text-violet-light" : "text-teal-deep"}`}>
              {assistant.subtitle}
            </p>
            <p className={`mt-7 max-w-2xl text-lg leading-relaxed ${neuro ? "text-white/80" : "text-ink/80"}`}>
              {assistant.intro}
            </p>
          </Reveal>

          <Reveal className="mt-12" delay={60}>
            <h3 className={`kicker ${neuro ? "!text-white/55" : ""}`}>What it’s for</h3>
            <ul className="mt-5 space-y-3">
              {assistant.purpose.map((p) => (
                <li key={p} className="flex gap-4 text-[1.05rem]">
                  <span
                    aria-hidden="true"
                    className={`mt-[0.6rem] h-px w-5 shrink-0 ${neuro ? "bg-violet-soft" : "bg-teal"}`}
                  />
                  <span className={neuro ? "text-white/85" : ""}>{p}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-12" delay={80}>
            <h3 className={`kicker ${neuro ? "!text-white/55" : ""}`}>Questions you could explore</h3>
            <ul className="mt-5 grid gap-3 sm:grid-cols-2">
              {assistant.examples.map((q) => (
                <li
                  key={q}
                  className={`relative rounded-[var(--radius)] border p-5 pl-12 text-[0.98rem] leading-snug ${
                    neuro ? "border-white/12 bg-white/[0.04] text-white/90" : "border-line bg-white"
                  }`}
                >
                  <MessageCircleQuestion
                    size={18}
                    strokeWidth={1.6}
                    aria-hidden="true"
                    className={`absolute top-5 left-5 ${neuro ? "text-violet-light" : "text-teal"}`}
                  />
                  {q}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="mt-12" delay={100}>
            <div
              className={`rounded-[var(--radius)] border-l-2 p-6 ${neuro ? "border-violet-soft bg-white/[0.04]" : "border-teal bg-white"}`}
            >
              <h3 className={`font-display font-medium ${neuro ? "text-white" : ""}`}>Know its limits</h3>
              <ul className={`mt-3 space-y-2 text-[0.95rem] leading-relaxed ${neuro ? "text-white/75" : "text-slate"}`}>
                {assistant.limitations.map((l) => (
                  <li key={l}>{l}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function SafetySection() {
  const items = [
    {
      icon: Stethoscope,
      t: "Information, not diagnosis",
      d: "Both assistants offer educational support. They are not substitutes for qualified healthcare professionals and cannot provide a definitive diagnosis or rule out a serious condition.",
    },
    {
      icon: AlertTriangle,
      t: "Emergencies come first",
      d: "If you have sudden or severe symptoms — such as a sudden severe headache, a seizure, sudden weakness, numbness, confusion, or trouble speaking — call 911 or your local emergency number now.",
    },
    {
      icon: Lock,
      t: "Your privacy on ChatGPT",
      d: "Conversations happen on ChatGPT and are governed by OpenAI’s policies, not HealthHubUs. Review them before sharing sensitive health details.",
      link: { href: site.chatgptPrivacy, label: "OpenAI privacy policy" },
    },
  ];
  return (
    <section className="section" aria-labelledby="safety-title">
      <div className="container-x">
        <Reveal className="grid gap-6 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="kicker">Before you launch</p>
            <h2 id="safety-title" className="mt-5 text-[length:var(--text-2xl)] font-medium">
              Use them thoughtfully.
            </h2>
          </div>
          <ul className="grid gap-8 md:col-span-8 md:grid-cols-3">
            {items.map((it) => (
              <li key={it.t} className="border-ink border-t pt-5">
                <it.icon size={20} strokeWidth={1.6} className="text-teal" aria-hidden="true" />
                <h3 className="font-display mt-5 text-lg font-medium">{it.t}</h3>
                <p className="text-slate mt-2 text-[0.95rem] leading-relaxed">{it.d}</p>
                {it.link && (
                  <a
                    href={it.link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-arrow text-teal mt-3 text-sm"
                  >
                    <span className="link-underline">{it.link.label}</span>
                    <ArrowUpRight size={14} aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
