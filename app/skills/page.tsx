import type { Metadata } from "next";
import { SkillCard } from "@/components/skills/SkillCard";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/data/skills";
import { buildMetadata } from "@/lib/metadata";
import type { SkillCategory } from "@/types";

export const metadata: Metadata = buildMetadata({
  title: "Skills",
  description:
    "An overview of Yasir Rasool's technical and professional skills — from web development and databases to teaching and business management.",
  path: "/skills",
});

const categories: SkillCategory[] = ["Development", "Tools & Platforms", "Professional"];

export default function SkillsPage() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="What I bring to the table"
          subtitle="A blend of technical skills built through self-directed learning, and professional skills built over years of teaching and business experience."
          align="center"
        />
        <div className="mt-12 space-y-12">
          {categories.map((category) => {
            const items = skills.filter((skill) => skill.category === category);
            if (items.length === 0) return null;

            return (
              <div key={category}>
                <FadeIn>
                  <h3 className="font-display text-xl font-semibold text-foreground">
                    {category}
                  </h3>
                </FadeIn>
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
                  {items.map((skill, index) => (
                    <FadeIn key={skill.name} delay={index * 0.05}>
                      <SkillCard skill={skill} />
                    </FadeIn>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
