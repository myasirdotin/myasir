import { ArrowRight, GraduationCap } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { skills } from "@/data/skills";

export function EducationSkills() {
  const highlights = skills.slice(0, 8);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Education & Skills" title="Always learning, always teaching" />
            <FadeIn delay={0.05}>
              <p className="mt-6 text-base text-foreground/70">
                My foundation in computer science came from years of teaching it — explaining
                concepts clearly enough for beginners helped me understand them more deeply
                myself. I&apos;ve since built on that foundation with hands-on, self-directed
                learning in modern web development.
              </p>
            </FadeIn>
            <FadeIn delay={0.1} className="mt-6 flex flex-wrap gap-2">
              {highlights.map((skill) => (
                <Badge key={skill.name}>{skill.name}</Badge>
              ))}
            </FadeIn>
            <FadeIn delay={0.15} className="mt-8">
              <Button href="/skills" variant="secondary">
                View All Skills
                <ArrowRight className="h-4 w-4" />
              </Button>
            </FadeIn>
          </div>
          <FadeIn delay={0.1}>
            <Card className="p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald/10 text-emerald dark:bg-gold/10 dark:text-gold-soft">
                <GraduationCap className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">
                Teaching as a Foundation
              </h3>
              <p className="mt-3 text-sm text-foreground/70">
                Years of teaching computer science and digital literacy gave me a strong base in
                core technology concepts and a practical, problem-solving mindset.
              </p>
              <p className="mt-3 text-sm text-foreground/70">
                I&apos;ve carried that mindset into self-taught web development — learning HTML,
                CSS, JavaScript, PHP, MySQL, and modern tools like Tailwind CSS, GitHub, and
                Vercel by building real projects.
              </p>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
