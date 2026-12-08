import { ArrowUpRight } from "lucide-react";
import type { Assistant } from "@/data/assistants";

/** Opens the original custom GPT on ChatGPT in a new tab. */
export function LaunchButton({
  assistant,
  variant,
  className = "",
}: {
  assistant: Assistant;
  variant?: "violet" | "teal" | "light" | "primary";
  className?: string;
}) {
  const v = variant ?? (assistant.id === "neurorisk" ? "violet" : "teal");
  return (
    <a
      href={assistant.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`btn btn-${v} ${className}`}
      aria-label={`Launch ${assistant.name} — opens ChatGPT in a new tab`}
    >
      Launch {assistant.name}
      <ArrowUpRight className="arrow-diag" size={18} aria-hidden="true" />
    </a>
  );
}

export function ExternalNote({ tone = "dark" }: { tone?: "dark" | "light" }) {
  return (
    <span className={`text-xs ${tone === "light" ? "text-white/60" : "text-slate"}`}>
      Opens on ChatGPT · external site
    </span>
  );
}
