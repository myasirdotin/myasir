import { Heart, Leaf, Ruler, ShieldCheck, Sparkles } from "lucide-react";
import type { ValueItem } from "@/types";

// Content for the "The Khadeejah of Kashmir" brand page.
// Update freely as the brand story, values, and links evolve.
export const khadeejah = {
  name: "The Khadeejah of Kashmir",
  tagline: "Ethical elegance, rooted in Kashmiri heritage.",
  // TODO: confirm/update the brand's live website URL.
  url: "https://www.thekhadeejah.com",
  story: [
    "The Khadeejah of Kashmir was founded with a simple belief: that modest fashion can be beautiful, ethical, and deeply connected to the place it comes from. Inspired by the textile heritage of Kashmir — its embroidery, craftsmanship, and centuries-old traditions — the brand brings that heritage into everyday, wearable pieces.",
    "Every collection is designed to honor modesty without compromising on elegance, blending traditional Kashmiri aesthetics with clean, contemporary silhouettes that feel at home anywhere in the world.",
  ],
  vision:
    "To build a brand that celebrates Kashmir's craftsmanship and culture while championing honest, transparent, and ethical commerce — where every customer knows exactly what they're buying, who made it, and how it fits.",
  values: [
    {
      title: "Ethical Sourcing",
      description:
        "Materials and craftsmanship are sourced with care, fairness, and respect for the people and traditions behind every piece.",
      icon: Leaf,
    },
    {
      title: "Transparent Commerce",
      description:
        "Clear pricing, honest descriptions, and no hidden surprises — building trust with every customer interaction.",
      icon: ShieldCheck,
    },
    {
      title: "Heritage Craftsmanship",
      description:
        "Designs inspired by Kashmir's rich textile traditions, reimagined for modern, everyday modest fashion.",
      icon: Sparkles,
    },
    {
      title: "Modest, Timeless Design",
      description:
        "Pieces created to be elegant and modest, designed to be worn and loved for years, not just a season.",
      icon: Heart,
    },
  ] satisfies ValueItem[],
  tailoring: {
    title: "Measurement-Based Tailoring",
    description:
      "Instead of relying on generic sizing, The Khadeejah of Kashmir is built around a measurement-based tailoring concept — every garment can be made to fit the individual, not the other way around.",
    points: [
      "Customers share their own measurements through a simple guided process.",
      "Each garment is cut and tailored to those measurements for a precise, comfortable fit.",
      "Reduces returns and waste compared to standard, one-size-fits-most sizing.",
      "Combines the personal touch of a tailor with the convenience of online shopping.",
    ],
    icon: Ruler,
  },
};
