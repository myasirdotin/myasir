import { Newspaper } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";

export function BlogPlaceholder() {
  return (
    <section className="py-16 md:py-24">
      <Container>
        <FadeIn>
          <Card className="flex flex-col items-center gap-4 px-6 py-12 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-emerald/10 text-emerald dark:bg-gold/10 dark:text-gold-soft">
              <Newspaper className="h-7 w-7" />
            </div>
            <h2 className="font-display text-2xl font-semibold text-foreground sm:text-3xl">
              Blog — Coming Soon
            </h2>
            <p className="max-w-xl text-sm text-foreground/70">
              I&apos;m working on a space to share thoughts on teaching, technology,
              entrepreneurship, and building ethical businesses from Kashmir. Check back soon for
              articles and updates.
            </p>
          </Card>
        </FadeIn>
      </Container>
    </section>
  );
}
