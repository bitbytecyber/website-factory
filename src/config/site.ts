/**
 * SITE CONFIGURATION — brand, navigation, contact and SEO defaults.
 *
 * Rebranding a project starts here and in src/styles/tokens.css. Components read
 * from this object; do not hard-code the brand name, URLs or contact details elsewhere.
 */

export type NavItem = {
  label: string;
  href: string;
  description?: string;
};

export type SocialLink = {
  label: string;
  href: string;
};

function resolveSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
  return raw.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "Orrery Systems",
  shortName: "Orrery",
  legalName: "Orrery Systems (demo brand)",
  tagline: "Engineering for agentic AI",
  description:
    "Orrery Systems designs and builds agentic AI systems, multi-agent architectures and the software around them — for teams that need AI to do real work inside real operations.",
  url: resolveSiteUrl(),
  locale: "en_US",
  /** Used as the copyright year; set explicitly to keep pages fully static. */
  copyrightYear: 2026,
  logo: {
    /** Inline SVG mark lives in src/components/shared/logo.tsx */
    alt: "Orrery Systems",
  },
  ogImage: "/opengraph-image",
  /**
   * Demo marker. scripts/validate-project.sh warns while this is still true so a
   * generated client project cannot ship with the factory's demo identity.
   */
  isDemoBrand: true,

  contact: {
    email: "hello@example.com",
    /** Optional — leave empty to hide. */
    phone: "",
    location: "Remote-first · Working across UTC−5 to UTC+5",
    responseTime: "We reply to project enquiries within two working days.",
  },

  social: [
    { label: "GitHub", href: "https://github.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
  ] satisfies SocialLink[],

  mainNav: [
    { label: "Services", href: "/services" },
    { label: "Agentic AI", href: "/services/agentic-ai" },
    { label: "Multi-agent", href: "/services/multi-agent-systems" },
    { label: "About", href: "/about" },
  ] satisfies NavItem[],

  primaryCta: { label: "Start a project", href: "/contact" },

  footerNav: [
    {
      title: "Services",
      items: [
        { label: "Agentic AI solutions", href: "/services/agentic-ai" },
        { label: "Multi-agent systems", href: "/services/multi-agent-systems" },
        { label: "AI automation", href: "/services/ai-automation" },
        { label: "Software engineering", href: "/services/software-engineering" },
      ],
    },
    {
      title: "Company",
      items: [
        { label: "All services", href: "/services" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ] satisfies { title: string; items: NavItem[] }[],

  seo: {
    titleTemplate: "%s · Orrery Systems",
    defaultTitle: "Orrery Systems — Engineering for agentic AI",
    keywords: [
      "agentic AI",
      "multi-agent systems",
      "AI automation",
      "enterprise AI integration",
      "custom AI applications",
      "software engineering agency",
    ],
    twitterHandle: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
