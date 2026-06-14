import { Compass, Target } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MissionVision() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Mission & Vision"
          title="What drives my work"
          align="center"
        />
        <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2">
          <FadeIn>
            <Card className="h-full p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald/10 text-emerald dark:bg-gold/10 dark:text-gold-soft">
                <Target className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Mission</h3>
              <p className="mt-3 text-sm text-foreground/70">
                To use technology and education to create opportunity — whether that&apos;s
                teaching a student their first lines of code, helping a small business go online,
                or building a brand rooted in honesty and craftsmanship.
              </p>
            </Card>
          </FadeIn>
          <FadeIn delay={0.05}>
            <Card className="h-full p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-emerald/10 text-emerald dark:bg-gold/10 dark:text-gold-soft">
                <Compass className="h-6 w-6" />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-foreground">Vision</h3>
              <p className="mt-3 text-sm text-foreground/70">
                To build a body of work — in teaching, business, and technology — that reflects
                Kashmir&apos;s heritage and potential, while staying grounded in ethical
                commerce, continuous learning, and genuinely useful digital experiences.
              </p>
            </Card>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
