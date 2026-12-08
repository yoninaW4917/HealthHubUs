import Link from "next/link";
import { asset, site } from "@/lib/site";

/** The original HealthHubUs mark, displayed as-is, beside the wordmark. */
export function Logo({ tone = "dark", size = 36 }: { tone?: "dark" | "light"; size?: number }) {
  return (
    <Link href="/" className="group inline-flex items-center gap-3 rounded-md" aria-label={`${site.name} — home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={asset(site.logo.small)}
        alt=""
        width={Math.round((size * site.logo.width) / site.logo.height)}
        height={size}
        className="shrink-0"
      />
      <span
        className={`font-display text-[1.15rem] font-semibold tracking-[-0.02em] ${
          tone === "light" ? "text-white" : "text-ink"
        }`}
      >
        HealthHub<span className={tone === "light" ? "text-cyan" : "text-teal"}>Us</span>
      </span>
    </Link>
  );
}
