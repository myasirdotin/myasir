import { stats } from "@/data/stats";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { StatCounter } from "@/components/shared/StatCounter";

export function StatsSection() {
  return (
    <section className="py-12 md:py-16">
      <Container>
        <div className="grid grid-cols-2 gap-8 rounded-card border bg-surface px-6 py-10 shadow-card sm:grid-cols-4">
          {stats.map((stat, index) => (
            <FadeIn key={stat.label} delay={index * 0.05} className="text-center">
              <StatCounter stat={stat} />
              <p className="mt-2 text-sm text-foreground/70">{stat.label}</p>
            </FadeIn>
          ))}
        </div>
      </Container>
    </section>
  );
}
