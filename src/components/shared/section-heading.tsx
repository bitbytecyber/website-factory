import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { keepCompoundsTogether } from "./keep-compounds";

type SectionHeadingProps = {
  label: string;
  title: ReactNode;
  body?: ReactNode;
  id?: string;
  className?: string;
  as?: "h1" | "h2";
};

/**
 * Consistent section opener: mono label, display headline, optional body.
 * Two-column on large screens so headlines never stretch across the full grid.
 */
export function SectionHeading({ label, title, body, id, className, as = "h2" }: SectionHeadingProps) {
  const Heading = as;
  return (
    <div className={cn("grid gap-6 lg:grid-cols-12 lg:gap-8", className)}>
      <p className="label text-muted-foreground lg:col-span-3 lg:pt-3">
        <span aria-hidden="true" className="mr-2 inline-block size-1.5 translate-y-[-2px] bg-signal" />
        {label}
      </p>
      <div className="lg:col-span-9">
        <Heading id={id} className="max-w-[18ch] font-display text-display-md text-balance">
          {keepCompoundsTogether(title)}
        </Heading>
        {body ? <p className="mt-6 max-w-prose text-lead text-pretty text-muted-foreground">{body}</p> : null}
      </div>
    </div>
  );
}
