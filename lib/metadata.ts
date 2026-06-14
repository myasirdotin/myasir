import type { Metadata } from "next";
import { siteConfig } from "@/data/site";

/**
 * Build per-page metadata that merges with the root layout's title template
 * and Open Graph / Twitter defaults.
 */
export function buildMetadata({
  title,
  description,
  path = "",
}: {
  title: string;
  description?: string;
  path?: string;
}): Metadata {
  const url = `${siteConfig.url}${path}`;
  const desc = description ?? siteConfig.description;

  return {
    title,
    description: desc,
    alternates: { canonical: url },
    openGraph: {
      title,
      description: desc,
      url,
    },
    twitter: {
      title,
      description: desc,
    },
  };
}
