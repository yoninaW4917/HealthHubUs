/**
 * Site-wide configuration. Update links, assistant destinations and navigation
 * here; components read from this file only.
 */

export const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Public URL of the deployed site (used for canonical URLs, sitemap, OG). */
export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://yoninaw4917.github.io/HealthHubUs").replace(
  /\/$/,
  "",
);

/** Prefix a file in /public with the deployment base path. */
export function asset(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Founder's LinkedIn profile: the single source for every LinkedIn link and structured-data reference. */
export const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/yoninaw";

export const site = {
  name: "HealthHubUs",
  shortName: "H2U",
  tagline: "Better health begins with better questions.",
  /** Functional title for the homepage tool hub. */
  toolsTitle: "AI assistants for your health questions",
  description:
    "Use NeuroRisk and MediQuery, two AI assistants on ChatGPT, to explore health questions and prepare for conversations with healthcare professionals.",
  logo: {
    /** Original logo, unmodified. */
    full: "/assets/branding/healthhubus-logo.png",
    /** Same artwork, proportionally downscaled for the header. */
    small: "/assets/branding/healthhubus-logo-120.png",
    width: 489,
    height: 510,
  },
  founder: {
    name: "Yonina Wu",
    role: "Founder & Developer",
    linkedin: FOUNDER_LINKEDIN,
    portrait: "/assets/founder/yonina-wu.png",
  },
  chatgptPrivacy: "https://openai.com/policies/privacy-policy/",
} as const;

export type NavItem = { label: string; href: string };

/** The homepage is the tool hub, so "Health Assistants" (and the logo) lead there. */
export const mainNav: NavItem[] = [
  { label: "Health Assistants", href: "/" },
  { label: "Blog", href: "/blog/" },
  { label: "About", href: "/about/" },
];

/** Per-page metadata with a canonical URL that respects the base path. */
export function pageMeta({ title, description, path }: { title: string; description: string; path: string }) {
  const url = `${siteUrl}${path}`;
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website" as const,
      siteName: site.name,
      title: `${title} · ${site.name}`,
      description,
      url,
      images: [{ url: `${siteUrl}/assets/branding/og-image.png`, width: 1200, height: 630, alt: site.name }],
    },
  };
}
