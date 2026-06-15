import type { Metadata } from "next";
import { MyStory } from "@/components/about/MyStory";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "A short note from Yasir — a learner from Srinagar, Kashmir, on building The Khadeejah of Kashmir.",
  path: "/about",
});

export default function AboutPage() {
  return <MyStory />;
}
