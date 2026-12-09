import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { basePath, siteUrl } from "@/lib/site";

/**
 * Compatibility route. The assistants now live on the homepage, so the former
 * /assistants/ page forwards there, keeping any #neurorisk / #mediquery anchor.
 * GitHub Pages has no server redirects, so this is done in the page itself.
 */
export const metadata = {
  title: "AI Assistants",
  robots: { index: false, follow: true },
  alternates: { canonical: `${siteUrl}/` },
};

const home = `${basePath}/`;

export default function AssistantsRedirect() {
  return (
    <>
      <meta httpEquiv="refresh" content={`1; url=${home}`} />
      <script dangerouslySetInnerHTML={{ __html: `location.replace(${JSON.stringify(home)} + location.hash);` }} />
      <section className="container-x flex min-h-[50vh] flex-col items-start justify-center py-20">
        <h1 className="text-[length:var(--text-2xl)] font-medium">The assistants are on the homepage.</h1>
        <Link href="/" className="btn btn-primary mt-6">
          Go to NeuroRisk and MediQuery
          <ArrowRight className="arrow-right" size={18} aria-hidden="true" />
        </Link>
      </section>
    </>
  );
}
