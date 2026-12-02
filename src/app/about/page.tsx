import { aboutContent } from "@/content/about";
import { breadcrumbJsonLd, pageMetadata } from "@/lib/seo";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { JsonLd } from "@/components/shared/json-ld";
import { Reveal } from "@/components/shared/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { CtaBand } from "@/components/sections/cta-band";
import { LogoMark } from "@/components/shared/logo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "Orrery Systems is a small, senior studio of engineers and designers building agentic AI systems and the software around them.",
  path: "/about",
});

export default function AboutPage() {
  const { hero, story, principles, engagements, notFor } = aboutContent;
  return (
    <>
      <PageHero
        eyebrow={hero.eyebrow}
        title={hero.title}
        lead={hero.lead}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "About", href: "/about" },
        ]}
      />

      <section aria-labelledby="story-title" className="py-section">
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="story-title" className="label text-muted-foreground">
              {story.label}
            </h2>
            <LogoMark className="mt-8 size-32 text-ink lg:size-44" />
          </div>
          <div className="space-y-6 lg:col-span-8">
            {story.paragraphs.map((p, i) => (
              <p
                key={p}
                className={
                  i === 0
                    ? "font-display text-[clamp(1.5rem,1.1rem+1.6vw,2.5rem)] leading-[1.15] tracking-tight text-balance"
                    : "max-w-prose text-lead text-muted-foreground"
                }
              >
                {p}
              </p>
            ))}
          </div>
        </Container>
      </section>

      <section aria-labelledby="principles-title" className="surface-carbon py-section">
        <Container>
          <SectionHeading id="principles-title" label={principles.label} title="What we hold ourselves to" />
          <ol className="mt-14 grid gap-px bg-border md:grid-cols-2">
            {principles.items.map((item, i) => (
              <li key={item.title} className="bg-carbon p-8 lg:p-10">
                <span aria-hidden="true" className="label text-signal">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 font-display text-3xl tracking-tight">{item.title}</h3>
                <p className="mt-3 max-w-md text-muted-foreground">{item.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section aria-labelledby="engagements-title" className="py-section">
        <Container>
          <SectionHeading id="engagements-title" label={engagements.label} title={engagements.title} />
          <ul className="mt-14 border-t border-border">
            {engagements.items.map((item, i) => (
              <li key={item.title} className="border-b border-border">
                <Reveal delay={i * 0.05} className="grid gap-4 py-8 md:grid-cols-12 md:gap-6">
                  <h3 className="font-display text-3xl tracking-tight md:col-span-4">{item.title}</h3>
                  <p className="text-muted-foreground md:col-span-5">{item.body}</p>
                  <p className="label text-ink md:col-span-3 md:pt-1.5">{item.fit}</p>
                </Reveal>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        aria-labelledby="notfor-title"
        className="border-t border-border bg-paper-deep/50 py-section-sm"
      >
        <Container className="grid gap-8 lg:grid-cols-12">
          <h2 id="notfor-title" className="font-display text-display-md lg:col-span-4">
            {notFor.label}
          </h2>
          <ul className="space-y-4 lg:col-span-8">
            {notFor.items.map((item) => (
              <li key={item} className="flex gap-4 text-lg">
                <span aria-hidden="true" className="font-mono text-signal-ink">
                  ×
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBand />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About", path: "/about" },
        ])}
      />
    </>
  );
}
