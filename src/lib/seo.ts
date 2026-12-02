import type { Metadata } from "next";
import { siteConfig } from "@/config/site";

type PageMetadataInput = {
  title?: string;
  description?: string;
  /** Route path beginning with "/", used for the canonical URL. */
  path: string;
  noIndex?: boolean;
};

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${siteConfig.url}/`).toString();
}

/** Build per-page metadata with canonical, Open Graph and Twitter card fields. */
export function pageMetadata({ title, description, path, noIndex }: PageMetadataInput): Metadata {
  const resolvedDescription = description ?? siteConfig.description;
  const ogTitle = title ? `${title} · ${siteConfig.name}` : siteConfig.seo.defaultTitle;
  // Page-level openGraph replaces the parent object entirely, so the default
  // card from src/app/opengraph-image.tsx must be referenced explicitly.
  const image = { url: siteConfig.ogImage, width: 1200, height: 630, alt: siteConfig.seo.defaultTitle };

  return {
    title: title ?? { absolute: siteConfig.seo.defaultTitle },
    description: resolvedDescription,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      title: ogTitle,
      description: resolvedDescription,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description: resolvedDescription,
      images: [image.url],
      ...(siteConfig.seo.twitterHandle ? { site: siteConfig.seo.twitterHandle } : {}),
    },
    ...(noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    email: siteConfig.contact.email,
    sameAs: siteConfig.social.map((s) => s.href),
  };
}

export function serviceJsonLd(service: { title: string; summary: string; slug: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.summary,
    url: absoluteUrl(`/services/${service.slug}`),
    provider: { "@type": "Organization", name: siteConfig.name, url: siteConfig.url },
  };
}

export function faqJsonLd(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}
