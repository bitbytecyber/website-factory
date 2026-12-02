import { services } from "@/content/services";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/container";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { ServicesIndex } from "@/components/sections/services-index";
import { CtaBand } from "@/components/sections/cta-band";

export const metadata = pageMetadata({
  title: "Services",
  description:
    "Agentic AI solutions, multi-agent systems, AI workflow automation and custom software engineering — scoped, evaluated and built for production.",
  path: "/services",
});

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="What we design, build and hand over."
        lead="Four disciplines that usually work together. Each engagement starts with a clear job to be done and ends with a system your team owns."
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Services", href: "/services" },
        ]}
      />

      <section aria-label="Service list" className="py-section-sm">
        <Container>
          <ServicesIndex headingLevel="h2" />
        </Container>
      </section>

      <section
        aria-labelledby="compare-title"
        className="border-t border-border bg-paper-deep/50 py-section-sm"
      >
        <Container>
          <h2 id="compare-title" className="font-display text-display-md">
            Which one do you need?
          </h2>
          <div className="mt-10 overflow-x-auto" role="region" aria-labelledby="compare-title" tabIndex={0}>
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">Comparison of services by typical starting point</caption>
              <thead>
                <tr className="border-b border-ink">
                  <th scope="col" className="label py-3 pr-6 font-medium">
                    Service
                  </th>
                  <th scope="col" className="label py-3 pr-6 font-medium">
                    Start here when…
                  </th>
                  <th scope="col" className="label py-3 font-medium">
                    You leave with
                  </th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.slug} className="border-b border-border align-top">
                    <th scope="row" className="py-5 pr-6 font-display text-xl font-normal tracking-tight">
                      {service.title}
                    </th>
                    <td className="py-5 pr-6 text-muted-foreground">{service.signals[0]}</td>
                    <td className="py-5 text-muted-foreground">
                      <ul className="space-y-1">
                        {service.handover.slice(0, 2).map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Container>
      </section>

      <CtaBand />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Services", path: "/services" },
        ])}
      />
    </>
  );
}
