import { contactContent } from "@/content/contact";
import { siteConfig } from "@/config/site";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/container";
import { JsonLd } from "@/components/shared/json-ld";
import { PageHero } from "@/components/sections/page-hero";
import { ContactForm } from "@/components/sections/contact-form";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Tell us about the process or product you have in mind. A senior engineer reads every enquiry and replies within two working days.",
  path: "/contact",
});

export default function ContactPage() {
  const { hero, expectations } = contactContent;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Contact", href: "/contact" },
        ]}
      />
      <section aria-label="Contact form" className="py-section-sm">
        <Container className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
          <aside className="lg:col-span-4 lg:col-start-9">
            <h2 className="label text-muted-foreground">{expectations.label}</h2>
            <ol className="mt-6 space-y-6">
              {expectations.steps.map((step, i) => (
                <li key={step} className="flex gap-4">
                  <span aria-hidden="true" className="font-display text-3xl leading-none text-signal-ink">
                    {i + 1}
                  </span>
                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
            <div className="mt-12 border-t border-border pt-8">
              <h2 className="label text-muted-foreground">Prefer email?</h2>
              <a
                href={`mailto:${siteConfig.contact.email}`}
                className="link-underline mt-3 inline-block font-display text-2xl tracking-tight"
              >
                {siteConfig.contact.email}
              </a>
              <p className="mt-4 text-sm text-muted-foreground">{siteConfig.contact.location}</p>
            </div>
          </aside>
        </Container>
      </section>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
    </>
  );
}
