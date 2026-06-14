import { ExternalLink } from "lucide-react";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { khadeejah } from "@/data/khadeejah";

export function BrandHero() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <FadeIn className="text-center">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-gold">
            A Project by Yasir Rasool
          </p>
          <h1 className="font-display text-4xl font-semibold tracking-tight text-foreground sm:text-5xl md:text-6xl">
            {khadeejah.name}
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-base text-foreground/70 sm:text-lg">
            {khadeejah.tagline}
          </p>
          <div className="mt-8 flex justify-center">
            <Button href={khadeejah.url} variant="primary" size="md">
              Visit thekhadeejah.com
              <ExternalLink className="h-4 w-4" />
            </Button>
          </div>
        </FadeIn>
        <FadeIn delay={0.1} className="mt-12">
          <ImagePlaceholder label={khadeejah.name} aspect="banner" />
        </FadeIn>
      </Container>
    </section>
  );
}
