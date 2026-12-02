import { homeContent } from "@/content/home";
import { Container } from "@/components/shared/container";
import { Reveal } from "@/components/shared/reveal";

export function ProcessTimeline() {
  const { process } = homeContent;
  return (
    <section aria-labelledby="process-title" className="py-section">
      <Container className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="lg:sticky lg:top-28">
            <p className="label text-muted-foreground">
              <span aria-hidden="true" className="mr-2 inline-block size-1.5 translate-y-[-2px] bg-signal" />
              {process.label}
            </p>
            <h2 id="process-title" className="mt-6 max-w-[14ch] font-display text-display-md text-balance">
              {process.title}
            </h2>
          </div>
        </div>
        <ol className="lg:col-span-8">
          {process.steps.map((step, i) => (
            <li key={step.title} className="border-t border-border last:border-b">
              <Reveal className="grid gap-4 py-10 sm:grid-cols-[6rem_1fr]">
                <span aria-hidden="true" className="font-display text-6xl leading-none text-signal-ink">
                  {i + 1}
                </span>
                <div>
                  <h3 className="font-display text-3xl tracking-tight">{step.title}</h3>
                  <p className="mt-3 max-w-prose text-muted-foreground">{step.body}</p>
                  <p className="label mt-5 text-ink">
                    <span className="text-muted-foreground">Output → </span>
                    {step.output}
                  </p>
                </div>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
