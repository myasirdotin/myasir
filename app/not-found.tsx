import { Home } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export default function NotFound() {
  return (
    <section className="flex flex-1 items-center py-16 md:py-24">
      <Container className="flex flex-col items-center text-center">
        <p className="font-display text-7xl font-semibold text-gold sm:text-8xl">404</p>
        <h1 className="mt-4 font-display text-2xl font-semibold text-foreground sm:text-3xl">
          Page not found
        </h1>
        <p className="mt-3 max-w-md text-base text-foreground/70">
          The page you&apos;re looking for doesn&apos;t exist or may have been moved.
        </p>
        <div className="mt-8">
          <Button href="/" variant="primary">
            <Home className="h-4 w-4" />
            Back to Home
          </Button>
        </div>
      </Container>
    </section>
  );
}
