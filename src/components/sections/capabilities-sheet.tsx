import { homeContent } from "@/content/home";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

/** A datasheet-style capability matrix: hairline grid, mono labels, no cards. */
export function CapabilitiesSheet() {
  const { capabilities } = homeContent;
  return (
    <section
      aria-labelledby="capabilities-title"
      className="border-t border-border bg-paper-deep/50 py-section"
    >
      <Container>
        <SectionHeading id="capabilities-title" label={capabilities.label} title={capabilities.title} />
        <dl className="mt-16 grid border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.groups.map((group, i) => (
            <div key={group.title} className="border-r border-b border-border p-6 lg:p-8">
              <dt className="flex items-baseline justify-between">
                <span className="font-display text-2xl tracking-tight">{group.title}</span>
                <span aria-hidden="true" className="label text-muted-foreground">
                  {String(i + 1).padStart(2, "0")}
                </span>
              </dt>
              <dd className="mt-6">
                <ul className="space-y-2.5 font-mono text-[0.8125rem] text-muted-foreground">
                  {group.items.map((item) => (
                    <li key={item} className="flex gap-3">
                      <span aria-hidden="true" className="text-signal-ink">
                        /
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
