import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { homeContent } from "@/content/home";
import { Container } from "@/components/shared/container";
import { OrbitDiagram } from "@/components/sections/orbit-diagram";

export function HomeHero() {
  const { hero } = homeContent;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden border-b border-border">
      <Container className="grid items-center gap-10 pt-14 pb-16 md:pt-20 lg:grid-cols-12 lg:gap-6 lg:pt-24 lg:pb-24">
        <div className="lg:col-span-7">
          <p className="label flex items-center gap-3 text-muted-foreground">
            <span aria-hidden="true" className="inline-block h-px w-8 bg-signal" />
            {hero.eyebrow}
          </p>
          <h1 id="hero-title" className="mt-8 font-display text-display-xl text-balance">
            {hero.titleLead} <em className="text-signal-ink italic">{hero.titleEmphasis}</em> {hero.titleTail}
          </h1>
          <p className="mt-8 max-w-[36rem] text-lead text-pretty text-muted-foreground">{hero.lead}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-6">
            <Link
              href={hero.primaryCta.href}
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-md bg-ink px-6 font-medium text-paper transition-colors hover:bg-signal"
            >
              {hero.primaryCta.label}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </Link>
            <Link
              href={hero.secondaryCta.href}
              className="link-underline inline-flex h-12 items-center font-medium"
            >
              {hero.secondaryCta.label}
            </Link>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[34rem] lg:col-span-5 lg:max-w-none">
          <OrbitDiagram className="h-auto w-full" />
        </div>
      </Container>
    </section>
  );
}
