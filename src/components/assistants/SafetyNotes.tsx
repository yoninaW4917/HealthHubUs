import { ArrowUpRight, Lock, Phone, Stethoscope } from "lucide-react";
import { site } from "@/lib/site";

/** Always-visible emergency guidance. Shown before the assistants, never behind an interaction. */
export function EmergencyNote({ className = "" }: { className?: string }) {
  return (
    <aside
      aria-label="Emergency guidance"
      className={`border-line flex items-start gap-3 rounded-[var(--radius)] border bg-white/80 px-3.5 py-3 text-[0.85rem] leading-snug backdrop-blur-sm sm:p-4 sm:text-[0.9rem] sm:shadow-[var(--shadow-soft)] ${className}`}
    >
      <span className="bg-ink inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-white">
        <Phone size={14} aria-hidden="true" />
      </span>
      <p className="text-slate">
        <strong className="text-ink font-semibold">In an emergency, call 911</strong> or your local emergency number —
        for example, a sudden severe headache, weakness, confusion, or trouble speaking.
      </p>
    </aside>
  );
}

/** What every user should know before launching an assistant. */
export function SafetyNotes({ className = "" }: { className?: string }) {
  return (
    <ul
      aria-label="Before you start"
      className={`border-line bg-line grid gap-px overflow-hidden rounded-[var(--radius)] border md:grid-cols-2 ${className}`}
    >
      <li className="bg-paper flex gap-4 p-5">
        <Stethoscope size={20} strokeWidth={1.6} className="text-teal mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-slate text-[0.92rem] leading-relaxed">
          <strong className="font-display text-ink font-medium">Information, not a diagnosis.</strong> The assistants
          share general health information. They can’t diagnose or rule out a condition and don’t replace a healthcare
          professional.
        </p>
      </li>
      <li className="bg-paper flex gap-4 p-5">
        <Lock size={20} strokeWidth={1.6} className="text-teal mt-0.5 shrink-0" aria-hidden="true" />
        <p className="text-slate text-[0.92rem] leading-relaxed">
          <strong className="font-display text-ink font-medium">Conversations happen on ChatGPT.</strong> They follow
          OpenAI’s policies, not HealthHubUs’s, so think before sharing personal details.{" "}
          <a
            href={site.chatgptPrivacy}
            target="_blank"
            rel="noopener noreferrer"
            className="link-arrow text-teal-deep whitespace-nowrap"
          >
            <span className="link-underline">OpenAI privacy policy</span>
            <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </p>
      </li>
    </ul>
  );
}
