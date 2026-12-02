import { homeContent } from "@/content/home";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";

const agentChips = ["Research", "Tool use", "Drafting"];

/**
 * Multi-agent workflow visualisation. Rendered as a semantic ordered list so the
 * sequence is meaningful to screen readers; the rail and travelling signal are
 * decorative. Horizontal on desktop, vertical on small screens.
 */
export function ArchitectureFlow() {
  const { architecture } = homeContent;
  return (
    <section aria-labelledby="architecture-title" className="surface-carbon py-section">
      <Container>
        <SectionHeading
          id="architecture-title"
          label={architecture.label}
          title={architecture.title}
          body={architecture.body}
        />

        <div className="relative mt-16 lg:mt-24">
          {/* Desktop rail with travelling signal */}
          <div
            aria-hidden="true"
            className="absolute top-[11px] right-[8%] left-[8%] hidden h-px bg-carbon-line lg:block"
          >
            <span className="absolute -top-[3px] left-0 block size-[7px] rounded-full bg-signal shadow-[0_0_16px_4px_var(--color-signal)] motion-safe:animate-[rail_7s_linear_infinite]" />
          </div>
          {/* Mobile rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-carbon-line lg:hidden"
          />

          <ol className="relative grid gap-10 lg:grid-cols-6 lg:gap-6">
            {architecture.steps.map((step, i) => (
              <li key={step.id} className="relative pl-10 lg:pl-0">
                <span
                  aria-hidden="true"
                  className={
                    step.id === "orchestrator"
                      ? "absolute top-0 left-0 flex size-[23px] items-center justify-center rounded-full bg-signal lg:relative"
                      : "absolute top-0 left-0 flex size-[23px] items-center justify-center rounded-full border border-fog/60 bg-carbon lg:relative"
                  }
                >
                  <span
                    className={
                      step.id === "orchestrator"
                        ? "size-2 rounded-full bg-carbon"
                        : "size-1.5 rounded-full bg-fog"
                    }
                  />
                </span>
                <p className="label mt-0 text-muted-foreground lg:mt-6">
                  Step {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="mt-2 font-display text-2xl leading-tight tracking-tight">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                {step.id === "agents" ? (
                  <ul aria-label="Example specialist agents" className="mt-4 flex flex-wrap gap-1.5">
                    {agentChips.map((chip) => (
                      <li
                        key={chip}
                        className="label rounded-xs border border-border px-2 py-1 text-[0.65rem] text-fog"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
