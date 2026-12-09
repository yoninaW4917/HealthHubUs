import { Info, MessageCircleQuestion, Plus, SquareArrowOutUpRight } from "lucide-react";
import { MediGlyph, NeuroGlyph } from "@/components/graphics/AssistantGlyphs";
import type { Assistant } from "@/data/assistants";
import { LaunchButton } from "./LaunchButton";

/**
 * The homepage entry point for one assistant: what it is for, a launch button,
 * and optional details (example questions, limits) behind a disclosure.
 * NeuroRisk is set on deep navy/violet, MediQuery on mint/teal.
 */
export function ToolCard({ assistant, className = "" }: { assistant: Assistant; className?: string }) {
  const neuro = assistant.id === "neurorisk";
  const Glyph = neuro ? NeuroGlyph : MediGlyph;
  const muted = neuro ? "text-white/70" : "text-ink/70";

  return (
    <article
      id={assistant.id}
      aria-labelledby={`${assistant.id}-title`}
      className={`relative isolate flex scroll-mt-24 flex-col overflow-hidden rounded-[var(--radius-lg)] p-5 sm:p-8 ${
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
          className="pointer-events-none absolute -top-1/3 -right-1/4 -z-10 h-[120%] w-[80%] rounded-full bg-[radial-gradient(closest-side,rgb(91_42_134/0.55),transparent)]"
        />
      )}

      <header className="flex items-center justify-between gap-3 sm:gap-4">
        <div className="min-w-0">
          <h2
            id={`${assistant.id}-title`}
            className="text-[clamp(2rem,1.6rem+1.4vw,2.75rem)] leading-none font-medium tracking-[-0.035em]"
          >
            {assistant.name}
          </h2>
          <p
            className={`font-display mt-2 text-[0.95rem] sm:text-lg ${neuro ? "text-violet-light" : "text-teal-deep"}`}
          >
            {assistant.focus}
          </p>
        </div>
        <Glyph className="-my-2 -mr-1 h-auto w-14 shrink-0 sm:-mr-2 sm:w-28 lg:w-32" />
      </header>

      <p
        className={`mt-3 max-w-xl text-[0.95rem] leading-relaxed sm:mt-4 sm:text-[1.05rem] ${neuro ? "text-white/85" : "text-ink/85"}`}
      >
        {assistant.description}
      </p>

      <ul
        className="mt-4 space-y-1.5 text-[0.95rem] max-sm:order-1"
        aria-label={`Topics ${assistant.name} can help with`}
      >
        {assistant.topics.map((t) => (
          <li key={t} className="flex items-center gap-3">
            <span aria-hidden="true" className={`h-px w-4 shrink-0 ${neuro ? "bg-violet-light" : "bg-teal"}`} />
            <span className={neuro ? "text-white/80" : "text-ink/80"}>{t}</span>
          </li>
        ))}
      </ul>

      <div className="mt-5 sm:mt-6">
        <LaunchButton
          assistant={assistant}
          variant={neuro ? "light" : "primary"}
          className="!min-h-[3.25rem] w-full !text-base sm:w-auto sm:!px-7"
        />
        <ul className={`mt-3 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.8rem] ${muted}`}>
          <li className="inline-flex items-center gap-1.5">
            <SquareArrowOutUpRight size={14} aria-hidden="true" />
            Opens in ChatGPT
          </li>
          <li className="inline-flex items-center gap-1.5">
            <Info size={14} aria-hidden="true" />
            General information, not a diagnosis
          </li>
        </ul>
      </div>

      <details className={`group/details order-2 mt-6 border-t pt-1 ${neuro ? "border-white/12" : "border-ink/12"}`}>
        <summary
          className={`font-display flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 text-[0.92rem] font-medium [&::-webkit-details-marker]:hidden ${
            neuro ? "text-white/90 hover:text-white" : "text-ink/90 hover:text-ink"
          }`}
        >
          Example questions &amp; limits
          <Plus
            size={18}
            aria-hidden="true"
            className="transition-transform duration-300 group-open/details:rotate-45"
          />
        </summary>
        <div className="grid gap-6 pt-3 pb-1 sm:grid-cols-2">
          <div>
            <h3 className={`font-display text-xs tracking-[0.14em] uppercase ${muted}`}>Try asking</h3>
            <ul className="mt-3 space-y-2.5 text-[0.92rem] leading-snug">
              {assistant.examples.map((q) => (
                <li key={q} className="flex gap-2.5">
                  <MessageCircleQuestion
                    size={16}
                    strokeWidth={1.7}
                    aria-hidden="true"
                    className={`mt-0.5 shrink-0 ${neuro ? "text-violet-light" : "text-teal"}`}
                  />
                  <span className={neuro ? "text-white/85" : ""}>{q}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className={`font-display text-xs tracking-[0.14em] uppercase ${muted}`}>Know its limits</h3>
            <ul className={`mt-3 space-y-2.5 text-[0.92rem] leading-snug ${neuro ? "text-white/80" : "text-ink/80"}`}>
              {assistant.limitations.map((l) => (
                <li key={l}>{l}</li>
              ))}
            </ul>
          </div>
        </div>
      </details>
    </article>
  );
}
