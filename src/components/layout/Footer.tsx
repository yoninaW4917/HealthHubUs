import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { assistants } from "@/data/assistants";
import { mainNav, site } from "@/lib/site";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="on-dark bg-ink-deep relative overflow-hidden text-white/80">
      <div className="dot-grid-dark pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="spectrum-rule relative" aria-hidden="true" />
      <div className="container-x relative grid gap-12 pt-16 pb-10 md:grid-cols-12">
        <div className="md:col-span-5">
          <Logo tone="light" />
          <p className="mt-5 max-w-sm text-[0.95rem] leading-relaxed text-white/65">
            Making health information more accessible through artificial intelligence, research, and thoughtful
            technology.
          </p>
        </div>

        <nav aria-label="Footer" className="md:col-span-2">
          <h2 className="kicker kicker-plain !text-white/45">Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline text-[0.95rem] text-white/80 hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="md:col-span-3">
          <h2 className="kicker kicker-plain !text-white/45">Assistants</h2>
          <ul className="mt-4 space-y-2.5">
            {assistants.map((a) => (
              <li key={a.id}>
                <a
                  href={a.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-1.5 text-[0.95rem] text-white/80 hover:text-white"
                >
                  <span className="link-underline">{a.name}</span>
                  <ArrowUpRight
                    size={14}
                    aria-hidden="true"
                    className="opacity-60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  <span className="sr-only">(opens ChatGPT in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-2">
          <h2 className="kicker kicker-plain !text-white/45">Connect</h2>
          <ul className="mt-4 space-y-2.5">
            <li>
              <a
                href={site.founder.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[0.95rem] text-white/80 hover:text-white"
              >
                <span className="link-underline">LinkedIn</span>
                <ArrowUpRight size={14} aria-hidden="true" className="opacity-60" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          </ul>
        </div>

        <div className="border-t border-white/10 pt-8 md:col-span-12">
          <p className="max-w-3xl text-xs leading-relaxed text-white/50">
            <strong className="font-semibold text-white/70">Medical disclaimer.</strong> HealthHubUs and its AI
            assistants provide general information for educational purposes only. They are not a substitute for
            professional medical advice, diagnosis, or treatment. In an emergency, call 911 or your local emergency
            number.
          </p>
          <p className="font-display mt-6 text-xs tracking-[0.08em] text-white/40">
            © {year} {site.shortName} | {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
