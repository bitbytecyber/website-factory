import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/config/site";
import { Container } from "@/components/shared/container";

type CtaBandProps = {
  title?: string;
  body?: string;
};

/** Closing conversion block, reused at the end of every page. */
export function CtaBand({
  title = "Have a process that should run itself?",
  body = "Tell us what it involves. We will tell you honestly whether AI is the right tool — and what a first version could look like.",
}: CtaBandProps) {
  return (
    <section aria-labelledby="cta-title" className="bg-signal text-ink">
      <Container className="grid gap-10 py-section-sm lg:grid-cols-12 lg:items-end">
        <h2 id="cta-title" className="font-display text-display-lg text-balance lg:col-span-8">
          {title}
        </h2>
        <div className="lg:col-span-4">
          <p className="text-lg text-pretty">{body}</p>
          <Link
            href={siteConfig.primaryCta.href}
            className="group mt-8 inline-flex h-12 items-center gap-2 rounded-md bg-ink px-6 font-medium text-paper transition-colors hover:bg-carbon"
          >
            {siteConfig.primaryCta.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-1"
            />
          </Link>
        </div>
      </Container>
    </section>
  );
}
