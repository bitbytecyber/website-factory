import { cn } from "@/lib/utils";
import { siteConfig } from "@/config/site";

/** Brand mark: a sun with two orbits. Replace per project. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("size-7", className)} fill="none">
      <circle cx="16" cy="16" r="14.5" stroke="currentColor" strokeWidth="1.25" />
      <circle cx="16" cy="16" r="8.5" stroke="currentColor" strokeWidth="1.25" strokeDasharray="2 2.5" />
      <circle cx="16" cy="16" r="3.25" fill="var(--color-signal)" />
      <circle cx="27.6" cy="10" r="2" fill="currentColor" />
      <circle cx="9.6" cy="21.6" r="1.5" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <LogoMark />
      <span className="font-display text-[1.45rem] leading-none tracking-tight">{siteConfig.shortName}</span>
    </span>
  );
}
