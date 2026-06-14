import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function Badge({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-emerald/20 bg-emerald/5 px-3 py-1 text-xs font-medium text-emerald",
        "dark:border-gold/30 dark:bg-gold/10 dark:text-gold-soft",
        className
      )}
    >
      {children}
    </span>
  );
}
