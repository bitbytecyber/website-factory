import Link from "next/link";
import { homeContent } from "@/content/home";
import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { HomeHero } from "@/components/sections/home-hero";
import { ServicesIndex } from "@/components/sections/services-index";
import { ArchitectureFlow } from "@/components/sections/architecture-flow";
import { ProcessTimeline } from "@/components/sections/process-timeline";
import { CapabilitiesSheet } from "@/components/sections/capabilities-sheet";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata = pageMetadata({ path: "/" });

export default function HomePage() {
  const { statement, servicesIntro, principles } = homeContent;

  return (
    <>
      <HomeHero />

      <section aria-label={statement.label} className="py-section-sm">
        <Container>
          <Reveal className="grid gap-6 lg:grid-cols-12">
            <p className="label text-muted-foreground lg:col-span-3 lg:pt-3">{statement.label}</p>
            <p className="font-display text-[clamp(1.75rem,1.2rem+2vw,3rem)] leading-[1.12] tracking-tight text-balance lg:col-span-9">
              {statement.body} <span className="text-signal-ink">{statement.emphasis}</span>
            </p>
          </Reveal>
        </Container>
      </section>

      <section aria-labelledby="services-title" className="pb-section">
        <Container>
          <SectionHeading
            id="services-title"
            label={servicesIntro.label}
            title={servicesIntro.title}
            body={servicesIntro.body}
          />
          <ServicesIndex className="mt-14" />
          <p className="mt-8 text-right">
            <Link href="/services" className="link-underline font-medium">
              Compare all services
            </Link>
          </p>
        </Container>
      </section>

      <ArchitectureFlow />
      <ProcessTimeline />
      <CapabilitiesSheet />

      <section aria-labelledby="principles-title" className="py-section">
        <Container>
          <h2 id="principles-title" className="label text-muted-foreground">
            <span aria-hidden="true" className="mr-2 inline-block size-1.5 translate-y-[-2px] bg-signal" />
            {principles.label}
          </h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0 md:divide-x md:divide-border">
            {principles.items.map((item, i) => (
              <li key={item.title} className="md:px-8 md:first:pl-0 md:last:pr-0">
                <Reveal delay={i * 0.08}>
                  <h3 className="font-display text-display-md">{item.title}</h3>
                  <p className="mt-4 max-w-sm text-muted-foreground">{item.body}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
