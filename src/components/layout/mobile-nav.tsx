"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/shared/logo";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const links = [
    { label: "Home", href: "/" },
    ...siteConfig.footerNav.flatMap((group) => group.items),
  ].filter((link, i, all) => all.findIndex((l) => l.href === link.href) === i);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger
        className="inline-flex size-11 items-center justify-center rounded-md border border-border text-foreground md:hidden"
        aria-label="Open menu"
      >
        <Menu className="size-5" aria-hidden="true" />
      </SheetTrigger>
      <SheetContent side="right" className="w-full max-w-sm gap-0 bg-paper p-0">
        <div className="flex h-16 items-center border-b border-border px-6">
          <Logo />
        </div>
        <SheetTitle className="sr-only">Site navigation</SheetTitle>
        <SheetDescription className="sr-only">Links to every page on the site.</SheetDescription>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-6 py-6">
          <ul className="flex flex-col">
            {links.map((link) => (
              <li key={link.href} className="border-b border-border">
                <SheetClose asChild>
                  <Link href={link.href} className="block py-4 font-display text-3xl tracking-tight">
                    {link.label}
                  </Link>
                </SheetClose>
              </li>
            ))}
          </ul>
        </nav>
        <div className="border-t border-border p-6">
          <SheetClose asChild>
            <Link
              href={siteConfig.primaryCta.href}
              className="flex h-12 w-full items-center justify-center rounded-md bg-ink font-medium text-paper"
            >
              {siteConfig.primaryCta.label}
            </Link>
          </SheetClose>
          <p className="mt-4 text-sm text-muted-foreground">{siteConfig.contact.email}</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
