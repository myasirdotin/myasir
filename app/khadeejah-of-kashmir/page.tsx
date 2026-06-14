import type { Metadata } from "next";
import { BrandHero } from "@/components/khadeejah/BrandHero";
import { BrandStory } from "@/components/khadeejah/BrandStory";
import { EthicalCommerce } from "@/components/khadeejah/EthicalCommerce";
import { TailoringConcept } from "@/components/khadeejah/TailoringConcept";
import { JsonLd } from "@/components/seo/JsonLd";
import { khadeejah } from "@/data/khadeejah";
import { siteConfig } from "@/data/site";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: khadeejah.name,
  description:
    "The Khadeejah of Kashmir is an ethical modest-fashion brand rooted in Kashmiri heritage, built on transparent commerce and measurement-based tailoring.",
  path: "/khadeejah-of-kashmir",
});

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: khadeejah.name,
  url: khadeejah.url,
  description: khadeejah.vision,
  founder: {
    "@type": "Person",
    name: siteConfig.name,
    url: siteConfig.url,
  },
};

export default function KhadeejahPage() {
  return (
    <>
      <JsonLd data={organizationJsonLd} />
      <BrandHero />
      <BrandStory />
      <EthicalCommerce />
      <TailoringConcept />
    </>
  );
}
