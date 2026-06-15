import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";

export function MyStory() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <FadeIn>
            <ImagePlaceholder label="Yasir Rasool" aspect="portrait" />
          </FadeIn>
          <div>
            <SectionHeading eyebrow="About" title="A learner, building a brand" />
            <div className="mt-6 space-y-4 text-base text-foreground/70">
              <FadeIn delay={0.05}>
                <p>
                  I&apos;m Yasir, from Srinagar, Kashmir. I don&apos;t think of myself by a
                  job title — I think of myself as someone learning.
                </p>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p>
                  Most of my time goes into{" "}
                  <span className="font-medium text-emerald dark:text-gold-soft">
                    The Khadeejah of Kashmir
                  </span>
                  , a modest-fashion project rooted in Kashmiri heritage. It&apos;s built on
                  honest craft and measurement-based tailoring — garments made to fit the
                  person wearing them, not a generic size chart.
                </p>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p>
                  I learn the languages developers use, I like sharing what I learn, and I
                  enjoy the slow work of playing with text and code until a problem gives
                  way.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
