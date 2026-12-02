"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ComponentProps } from "react";
import { cn } from "@/lib/utils";

/** Link that marks itself as the current page with aria-current. */
export function NavLink({ href, className, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const pathname = usePathname();
  const isActive = href === "/" ? pathname === "/" : pathname === href;
  return (
    <Link
      href={href}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "relative transition-colors hover:text-foreground aria-[current=page]:text-foreground",
        "after:absolute after:inset-x-0 after:-bottom-1.5 after:h-px after:origin-left after:scale-x-0 after:bg-signal after:transition-transform after:duration-200 hover:after:scale-x-100 aria-[current=page]:after:scale-x-100",
        className,
      )}
      {...props}
    />
  );
}
