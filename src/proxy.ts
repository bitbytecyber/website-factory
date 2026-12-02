import { NextResponse, type NextRequest } from "next/server";
import { services } from "@/content/services";

/**
 * With Cache Components, a page streams its static shell (HTTP 200) before a
 * request-time notFound() runs, producing a "soft 404". To return a real 404
 * for unknown service slugs, check them here — before rendering starts — and
 * rewrite to a path that matches no route. Keep this check fast and static.
 */
const knownSlugs = new Set<string>(services.map((s) => s.slug));

export function proxy(request: NextRequest) {
  const slug = request.nextUrl.pathname.split("/")[2];
  if (slug && !knownSlugs.has(slug)) {
    return NextResponse.rewrite(new URL("/__not-found", request.url));
  }
  return NextResponse.next();
}

export const config = {
  matcher: "/services/:slug",
};
