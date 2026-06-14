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
            <SectionHeading eyebrow="My Story" title="From the classroom to entrepreneurship" />
            <div className="mt-6 space-y-4 text-base text-foreground/70">
              <FadeIn delay={0.05}>
                <p>
                  I&apos;m Yasir Rasool, based in Srinagar, Jammu &amp; Kashmir. My journey began
                  in the classroom, where I taught computer science and digital literacy —
                  helping students build confidence with technology, often for the first time.
                </p>
              </FadeIn>
              <FadeIn delay={0.1}>
                <p>
                  Alongside teaching, I spent years in the travel industry, working closely with
                  people from all walks of life and learning how to run a service-driven business
                  with care and reliability.
                </p>
              </FadeIn>
              <FadeIn delay={0.15}>
                <p>
                  That mix of education, hospitality, and curiosity eventually led me to web
                  development. What started as self-taught HTML and CSS grew into building full
                  websites, and later, founding{" "}
                  <span className="font-medium text-emerald dark:text-gold-soft">
                    The Khadeejah of Kashmir
                  </span>{" "}
                  — a modest-fashion brand rooted in Kashmiri heritage and ethical commerce.
                </p>
              </FadeIn>
              <FadeIn delay={0.2}>
                <p>
                  Today, I bring all of these threads together: teaching, entrepreneurship, and
                  technology — building digital experiences that are thoughtful, honest, and
                  built to last.
                </p>
              </FadeIn>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
