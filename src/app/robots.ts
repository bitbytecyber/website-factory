import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/lib/seo";

/**
 * Set NEXT_PUBLIC_ALLOW_INDEXING=false on staging/preview deployments so they
 * are never indexed.
 */
export default function robots(): MetadataRoute.Robots {
  const allowIndexing = process.env.NEXT_PUBLIC_ALLOW_INDEXING !== "false";
  return {
    rules: allowIndexing
      ? { userAgent: "*", allow: "/", disallow: ["/api/"] }
      : { userAgent: "*", disallow: "/" },
    sitemap: absoluteUrl("/sitemap.xml"),
  };
}
