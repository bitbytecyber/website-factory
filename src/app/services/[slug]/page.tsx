import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { getService, services } from "@/content/services";
import { breadcrumbJsonLd, faqJsonLd, pageMetadata, serviceJsonLd } from "@/lib/seo";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { JsonLd } from "@/components/shared/json-ld";
import { Reveal } from "@/components/shared/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return pageMetadata({
    title: service.title,
    description: service.summary,
    path: `/services/${service.slug}`,
  });
}

export default async function ServicePage({ params }: PageProps<"/services/[slug]">) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const related = service.related.map((s) => getService(s)).filter((s) => s !== undefined);

  return (
    <>
      <PageHero
        eyebrow={`Service ${service.index}`}
        title={service.headline}
        lead={service.intro}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
          { label: service.shortTitle, href: `/services/${service.slug}` },
        ]}
        aside={
          <div className="border-l-2 border-signal pl-6">
            <p className="label text-muted-foreground">Service</p>
            <p className="mt-2 font-display text-2xl tracking-tight">{service.title}</p>
            <Link href="/contact" className="link-underline mt-4 inline-block text-sm font-medium">
              Discuss a project
            </Link>
          </div>
        }
      />

      <section aria-labelledby="signals-title" className="py-section-sm">
        <Container className="grid gap-10 lg:grid-cols-12">
          <h2 id="signals-title" className="font-display text-display-md lg:col-span-4">
            You might need this if…
          </h2>
          <ul className="lg:col-span-8">
            {service.signals.map((signal) => (
              <li key={signal} className="flex gap-4 border-t border-border py-5 text-lg last:border-b">
                <Check aria-hidden="true" className="mt-1 size-5 shrink-0 text-signal-ink" />
                {signal}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section aria-labelledby="deliverables-title" className="surface-carbon py-section">
        <Container>
          <SectionHeading id="deliverables-title" label="Deliverables" title="What we build" />
          <dl className="mt-14 grid gap-px bg-border sm:grid-cols-2">
            {service.deliverables.map((item, i) => (
              <div key={item.title} className="bg-carbon p-8 lg:p-10">
                <dt>
                  <span aria-hidden="true" className="label text-signal">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-4 block font-display text-3xl tracking-tight">{item.title}</span>
                </dt>
                <dd className="mt-4 max-w-md text-muted-foreground">{item.body}</dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section aria-labelledby="approach-title" className="py-section">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="approach-title" className="font-display text-display-md">
              How we approach it
            </h2>
          </div>
          <ol className="grid gap-8 sm:grid-cols-2 lg:col-span-8">
            {service.approach.map((step, i) => (
              <li key={step.title}>
                <Reveal delay={i * 0.05}>
                  <p className="label text-signal-ink">Step {i + 1}</p>
                  <h3 className="mt-3 font-display text-2xl tracking-tight">{step.title}</h3>
                  <p className="mt-3 text-muted-foreground">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section
        aria-label="Technology and handover"
        className="border-t border-border bg-paper-deep/50 py-section-sm"
      >
        <Container className="grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="label text-muted-foreground">Typical technology</h2>
            <ul className="mt-6 space-y-3 font-mono text-sm">
              {service.stack.map((item) => (
                <li key={item} className="flex gap-3">
                  <span aria-hidden="true" className="text-signal-ink">
                    /
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="label text-muted-foreground">What you own at the end</h2>
            <ul className="mt-6 space-y-3">
              {service.handover.map((item) => (
                <li key={item} className="flex gap-3">
                  <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-signal-ink" />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <section aria-labelledby="faq-title" className="py-section">
        <Container className="grid gap-10 lg:grid-cols-12">
          <h2 id="faq-title" className="font-display text-display-md lg:col-span-4">
            Questions
          </h2>
          <div className="lg:col-span-8">
            {service.faqs.map((faq) => (
              <details key={faq.question} className="group border-t border-border last:border-b">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-medium [&::-webkit-details-marker]:hidden">
                  {faq.question}
                  <span
                    aria-hidden="true"
                    className="font-mono text-2xl text-signal-ink transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-prose pb-6 text-muted-foreground">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      {related.length > 0 ? (
        <section aria-labelledby="related-title" className="border-t border-border py-section-sm">
          <Container>
            <h2 id="related-title" className="label text-muted-foreground">
              Often combined with
            </h2>
            <ul className="mt-6 grid gap-px bg-border sm:grid-cols-2">
              {related.map((item) => (
                <li key={item.slug} className="bg-paper">
                  <Link
                    href={`/services/${item.slug}`}
                    className="group flex h-full items-start justify-between gap-6 p-6 transition-colors hover:bg-paper-deep lg:p-8"
                  >
                    <span>
                      <span className="block font-display text-3xl tracking-tight">{item.title}</span>
                      <span className="mt-2 block text-muted-foreground">{item.summary}</span>
                    </span>
                    <ArrowUpRight
                      aria-hidden="true"
                      className="size-6 shrink-0 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </Container>
        </section>
      ) : null}

      <CtaBand title={service.ctaTitle} />

      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={faqJsonLd(service.faqs)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ])}
      />
    </>
  );
}
