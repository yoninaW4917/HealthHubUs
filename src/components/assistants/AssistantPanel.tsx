import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MediGlyph, NeuroGlyph } from "@/components/graphics/AssistantGlyphs";
import type { Assistant } from "@/data/assistants";
import { ExternalNote, LaunchButton } from "./LaunchButton";

/** Homepage showcase panel. NeuroRisk is set on deep navy/violet, MediQuery on mint/teal. */
export function AssistantPanel({ assistant, className = "" }: { assistant: Assistant; className?: string }) {
  const neuro = assistant.id === "neurorisk";
  const Glyph = neuro ? NeuroGlyph : MediGlyph;

  return (
    <article
      aria-labelledby={`${assistant.id}-title`}
      className={`group relative isolate flex flex-col overflow-hidden rounded-[var(--radius-lg)] p-7 transition-shadow duration-500 hover:shadow-[var(--shadow-lift)] sm:p-10 ${
        neuro ? "on-dark bg-ink-deep text-white" : "bg-mint text-ink"
      } ${className}`}
    >
      <div
        className={`pointer-events-none absolute inset-0 -z-10 ${neuro ? "dot-grid-dark" : "dot-grid opacity-70"}`}
        aria-hidden="true"
      />
      {neuro && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-1/3 -right-1/4 -z-10 h-[140%] w-[90%] rounded-full bg-[radial-gradient(closest-side,rgb(91_42_134/0.55),transparent)]"
        />
      )}

      <div className="font-display flex items-center justify-between text-xs tracking-[0.16em] uppercase">
        <span className={neuro ? "text-white/55" : "text-slate"}>{assistant.index} / Assistant</span>
        <span className={neuro ? "text-violet-light" : "text-teal"}>Custom GPT</span>
      </div>

      <div className="relative mx-auto my-6 w-full max-w-[22rem] transition-transform duration-700 ease-out group-hover:scale-[1.03] sm:my-8">
        <Glyph className="h-auto w-full" />
      </div>

      <div className="mt-auto">
        <h3 id={`${assistant.id}-title`} className="text-[clamp(2.4rem,1.8rem+2.4vw,3.6rem)] font-medium">
          {assistant.name}
        </h3>
        <p className={`font-display mt-2 text-lg ${neuro ? "text-violet-light" : "text-teal-deep"}`}>
          {assistant.subtitle}
        </p>
        <p className={`mt-4 max-w-md leading-relaxed ${neuro ? "text-white/75" : "text-ink/75"}`}>
          {assistant.summary}
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
          <LaunchButton assistant={assistant} variant={neuro ? "light" : "primary"} />
          <Link
            href={`/assistants/#${assistant.id}`}
            className={`link-arrow text-[0.95rem] ${neuro ? "text-white/85 hover:text-white" : "text-ink"}`}
          >
            <span className="link-underline">Learn more</span>
            <ArrowRight size={16} aria-hidden="true" />
            <span className="sr-only">about {assistant.name}</span>
          </Link>
        </div>
        <div className="mt-4">
          <ExternalNote tone={neuro ? "light" : "dark"} />
        </div>
      </div>
    </article>
  );
}
