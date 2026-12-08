import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="relative overflow-hidden" aria-labelledby="nf-title">
      <div
        className="dot-grid pointer-events-none absolute inset-0 [mask-image:radial-gradient(ellipse_at_center,black,transparent_70%)]"
        aria-hidden="true"
      />
      <div className="container-x relative flex min-h-[60vh] flex-col items-start justify-center py-24">
        <p className="kicker">Error 404</p>
        <h1
          id="nf-title"
          className="mt-6 max-w-3xl text-[clamp(2.6rem,1.6rem+4vw,5rem)] leading-[0.98] font-medium tracking-[-0.04em]"
        >
          This page has <span className="text-gradient">no answer</span> yet.
        </h1>
        <p className="text-slate mt-6 max-w-xl text-lg">
          The page you’re looking for doesn’t exist or has moved. Here are a few good places to start instead.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-primary">
            Go to the homepage <ArrowRight className="arrow-right" size={18} aria-hidden="true" />
          </Link>
          <Link href="/assistants/" className="btn btn-ghost">
            AI Assistants
          </Link>
          <Link href="/blog/" className="btn btn-ghost">
            Blog
          </Link>
        </div>
      </div>
    </section>
  );
}
