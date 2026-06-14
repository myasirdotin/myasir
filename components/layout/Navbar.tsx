"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Download } from "lucide-react";
import { navigation } from "@/data/navigation";
import { siteConfig } from "@/data/site";
import { Container } from "@/components/ui/Container";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { MobileNav } from "@/components/layout/MobileNav";
import { cn } from "@/lib/utils";

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 sm:px-6">
      <Container className="px-0">
        <div className="flex items-center justify-between gap-2 rounded-full border bg-surface/80 px-4 py-2 shadow-card backdrop-blur-md sm:px-6">
          <Link href="/" className="font-display text-lg font-semibold text-foreground">
            {siteConfig.name}
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {navigation.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "rounded-full px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "text-emerald dark:text-gold-soft"
                      : "text-foreground/70 hover:text-foreground"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="/resume/resume.pdf"
              download
              className="hidden items-center gap-2 rounded-full border border-gold px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-gold/10 lg:inline-flex"
            >
              <Download className="h-4 w-4" />
              Resume
            </a>
            <ThemeToggle />
            <MobileNav />
          </div>
        </div>
      </Container>
    </header>
  );
}
