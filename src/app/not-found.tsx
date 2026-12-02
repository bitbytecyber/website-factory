import Link from "next/link";
import { Container } from "@/components/shared/container";

export const metadata = { title: "Page not found", robots: { index: false } };

export default function NotFound() {
  return (
    <section className="py-section">
      <Container size="narrow">
        <p className="label text-muted-foreground">Error 404</p>
        <h1 className="mt-6 font-display text-display-lg text-balance">
          This page has drifted out of orbit.
        </h1>
        <p className="mt-6 max-w-prose text-lead text-muted-foreground">
          The page you were looking for does not exist or has moved.
        </p>
        <div className="mt-10 flex flex-wrap gap-6">
          <Link
            href="/"
            className="inline-flex h-12 items-center rounded-md bg-ink px-6 font-medium text-paper hover:bg-signal"
          >
            Back to home
          </Link>
          <Link href="/services" className="link-underline inline-flex h-12 items-center font-medium">
            Browse services
          </Link>
        </div>
      </Container>
    </section>
  );
}
