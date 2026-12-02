/**
 * Renders structured data. This is the ONLY sanctioned use of
 * dangerouslySetInnerHTML in the codebase: the payload is built from our own
 * config/content (never user input) and "<" is escaped to prevent script injection.
 */
export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
