import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { khadeejah } from "@/data/khadeejah";

export function BrandStory() {
  return (
    <section className="bg-surface py-16 md:py-24">
      <Container>
        <div className="mx-auto max-w-3xl">
          <SectionHeading eyebrow="Brand Story" title="Rooted in Kashmiri heritage" align="center" />
          <div className="mt-8 space-y-4 text-base text-foreground/70">
            {khadeejah.story.map((paragraph, index) => (
              <FadeIn key={index} delay={index * 0.05}>
                <p>{paragraph}</p>
              </FadeIn>
            ))}
          </div>
          <FadeIn delay={0.15} className="mt-8 rounded-card border border-gold/30 bg-gold/5 p-6 text-center">
            <p className="font-display text-lg text-foreground">Our Vision</p>
            <p className="mt-2 text-sm text-foreground/70">{khadeejah.vision}</p>
          </FadeIn>
        </div>
      </Container>
    </section>
  );
}
