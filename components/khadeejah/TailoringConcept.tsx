import { CircleCheck } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { khadeejah } from "@/data/khadeejah";

export function TailoringConcept() {
  const { tailoring } = khadeejah;

  return (
    <section className="bg-surface py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <ImagePlaceholder icon={tailoring.icon} label={tailoring.title} aspect="square" />
          </FadeIn>
          <div>
            <SectionHeading eyebrow="How It Works" title={tailoring.title} />
            <FadeIn delay={0.05}>
              <p className="mt-6 text-base text-foreground/70">{tailoring.description}</p>
            </FadeIn>
            <ul className="mt-6 space-y-3">
              {tailoring.points.map((point, index) => (
                <FadeIn key={point} delay={0.1 + index * 0.05}>
                  <li className="flex items-start gap-3 text-sm text-foreground/70">
                    <CircleCheck className="mt-0.5 h-5 w-5 flex-shrink-0 text-emerald dark:text-gold-soft" />
                    <span>{point}</span>
                  </li>
                </FadeIn>
              ))}
            </ul>
          </div>
        </div>
      </Container>
    </section>
  );
}
