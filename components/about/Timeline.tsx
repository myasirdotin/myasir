import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { timeline } from "@/data/timeline";

export function Timeline() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Professional Journey"
          title="Milestones along the way"
          align="center"
        />
        <div className="relative mx-auto mt-12 max-w-2xl">
          <div className="absolute left-4 top-2 h-[calc(100%-1rem)] w-px bg-emerald/15 dark:bg-gold/20" />
          <div className="space-y-10">
            {timeline.map((entry, index) => (
              <FadeIn key={entry.year} delay={index * 0.05} className="relative pl-12">
                <span className="absolute left-4 top-1.5 h-3 w-3 -translate-x-1/2 rounded-full bg-gold ring-4 ring-surface" />
                <span className="font-display text-2xl font-semibold text-emerald dark:text-gold-soft">
                  {entry.year}
                </span>
                <h3 className="mt-1 text-lg font-semibold text-foreground">{entry.title}</h3>
                <p className="mt-2 text-sm text-foreground/70">{entry.description}</p>
              </FadeIn>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
