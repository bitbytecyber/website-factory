import type { ReactNode } from "react";
import Link from "next/link";
import { Container } from "@/components/shared/container";
import { keepCompoundsTogether } from "@/components/shared/keep-compounds";

type Crumb = { label: string; href: string };

type PageHeroProps = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  breadcrumbs?: Crumb[];
  aside?: ReactNode;
};

/** Interior page opener with optional breadcrumb trail and side content. */
export function PageHero({ eyebrow, title, lead, breadcrumbs, aside }: PageHeroProps) {
  return (
    <section className="border-b border-border">
      <Container className="pt-12 pb-16 md:pt-16 lg:pb-24">
        {breadcrumbs?.length ? (
          <nav aria-label="Breadcrumb" className="mb-10">
            <ol className="label flex flex-wrap items-center gap-2 text-muted-foreground">
              {breadcrumbs.map((crumb, i) => (
                <li key={crumb.href} className="flex items-center gap-2">
                  {i > 0 ? <span aria-hidden="true">/</span> : null}
                  {i === breadcrumbs.length - 1 ? (
                    <span aria-current="page" className="text-foreground">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link href={crumb.href} className="hover:text-foreground">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        ) : null}
        <div className="grid gap-10 lg:grid-cols-12">
          <div className={aside ? "lg:col-span-8" : "lg:col-span-10"}>
            <p className="label flex items-center gap-3 text-muted-foreground">
              <span aria-hidden="true" className="inline-block h-px w-8 bg-signal" />
              {eyebrow}
            </p>
            <h1 className="mt-6 font-display text-display-lg text-balance">{keepCompoundsTogether(title)}</h1>
            {lead ? (
              <p className="mt-8 max-w-[40rem] text-lead text-pretty text-muted-foreground">{lead}</p>
            ) : null}
          </div>
          {aside ? <div className="lg:col-span-4 lg:self-end">{aside}</div> : null}
        </div>
      </Container>
    </section>
  );
}
