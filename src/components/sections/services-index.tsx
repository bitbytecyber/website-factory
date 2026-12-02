import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/content/services";
import { cn } from "@/lib/utils";

/**
 * Editorial, numbered list of services. Deliberately a list of rows rather than
 * a grid of cards: it scans faster and reads like a table of contents.
 */
export function ServicesIndex({
  headingLevel = "h3",
  className,
}: {
  headingLevel?: "h2" | "h3";
  className?: string;
}) {
  const Heading = headingLevel;
  return (
    <ol className={cn("border-t border-border", className)}>
      {services.map((service) => (
        <li key={service.slug} className="border-b border-border">
          <Link
            href={`/services/${service.slug}`}
            className="group grid gap-3 py-8 transition-colors hover:bg-paper-deep/60 md:grid-cols-12 md:items-baseline md:gap-6 md:px-4 md:py-10"
          >
            <span className="label text-muted-foreground md:col-span-1">{service.index}</span>
            <Heading className="font-display text-[2rem] leading-none tracking-tight md:col-span-4 md:text-[2.5rem]">
              {service.title}
            </Heading>
            <p className="max-w-prose text-muted-foreground md:col-span-6">{service.summary}</p>
            <span className="hidden justify-self-end md:col-span-1 md:block">
              <ArrowUpRight
                aria-hidden="true"
                className="size-6 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-signal"
              />
            </span>
          </Link>
        </li>
      ))}
    </ol>
  );
}
