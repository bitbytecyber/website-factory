import Link from "next/link";
import { siteConfig } from "@/config/site";
import { Logo } from "@/components/shared/logo";

export function SiteFooter() {
  return (
    <footer className="surface-carbon">
      <div className="mx-auto w-full max-w-content px-gutter pt-20 pb-10">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo />
            <p className="mt-6 max-w-sm text-muted-foreground">{siteConfig.description}</p>
            <a
              href={`mailto:${siteConfig.contact.email}`}
              className="link-underline mt-8 inline-block font-display text-3xl tracking-tight"
            >
              {siteConfig.contact.email}
            </a>
          </div>

          {siteConfig.footerNav.map((group) => (
            <nav key={group.title} aria-label={group.title} className="lg:col-span-2">
              <h2 className="label text-muted-foreground">{group.title}</h2>
              <ul className="mt-5 space-y-3">
                {group.items.map((item) => (
                  <li key={item.href}>
                    <Link href={item.href} className="transition-colors hover:text-signal">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-3">
            <h2 className="label text-muted-foreground">Elsewhere</h2>
            <ul className="mt-5 space-y-3">
              {siteConfig.social.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    rel="noopener noreferrer"
                    target="_blank"
                    className="transition-colors hover:text-signal"
                  >
                    {link.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-8 text-sm text-muted-foreground">{siteConfig.contact.location}</p>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-border pt-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {siteConfig.copyrightYear} {siteConfig.legalName}
          </p>
          <p className="label">{siteConfig.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
