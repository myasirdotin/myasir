import type { Metadata } from "next";
import { EducationSkills } from "@/components/about/EducationSkills";
import { MissionVision } from "@/components/about/MissionVision";
import { MyStory } from "@/components/about/MyStory";
import { Timeline } from "@/components/about/Timeline";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Learn about Yasir Rasool's journey from teaching computer science to entrepreneurship, web development, and founding The Khadeejah of Kashmir.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <MyStory />
      <Timeline />
      <EducationSkills />
      <MissionVision />
    </>
  );
}
