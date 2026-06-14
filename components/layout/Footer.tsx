import Link from "next/link";
import { MapPin } from "lucide-react";
import { siteConfig } from "@/data/site";
import { navigation } from "@/data/navigation";
import { socialLinks } from "@/data/social";
import { Container } from "@/components/ui/Container";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 border-t bg-surface/50">
      <Container className="grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="sm:col-span-2 lg:col-span-2">
          <Link href="/" className="font-display text-xl font-semibold text-foreground">
            {siteConfig.name}
          </Link>
          <p className="mt-3 max-w-sm text-sm text-foreground/70">{siteConfig.footerTagline}</p>
          <p className="mt-4 flex items-center gap-2 text-sm text-foreground/60">
            <MapPin className="h-4 w-4 text-gold" />
            {siteConfig.location}
          </p>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2">
            {navigation.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-foreground/70 transition-colors hover:text-emerald dark:hover:text-gold-soft"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-sm font-semibold uppercase tracking-wider text-foreground">
            Connect
          </h3>
          <div className="mt-4 flex flex-wrap gap-3">
            {socialLinks.map((link) => {
              const Icon = link.icon;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={link.name}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border text-foreground/70 transition-colors hover:border-gold hover:text-gold"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
          <a
            href={`mailto:${siteConfig.email}`}
            className="mt-4 inline-block text-sm text-foreground/70 transition-colors hover:text-emerald dark:hover:text-gold-soft"
          >
            {siteConfig.email}
          </a>
        </div>
      </Container>

      <div className="border-t">
        <Container className="flex flex-col items-center justify-between gap-2 py-6 text-center text-xs text-foreground/60 sm:flex-row sm:text-left">
          <p>
            &copy; {year} {siteConfig.name}. All rights reserved.
          </p>
          <p>{siteConfig.footerTagline}</p>
        </Container>
      </div>
    </footer>
  );
}
