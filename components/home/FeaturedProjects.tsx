import { ArrowRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { FadeIn } from "@/components/ui/FadeIn";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/data/projects";

export function FeaturedProjects() {
  const featured = projects.filter((project) => project.featured).slice(0, 3);

  return (
    <section className="py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Featured Work"
          title="Selected Projects"
          subtitle="A few of the projects I've built and contributed to — spanning ethical commerce, education, and web development."
        />
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((project, index) => (
            <FadeIn key={project.id} delay={index * 0.1}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
        <FadeIn delay={0.2} className="mt-12 flex justify-center">
          <Button href="/projects" variant="secondary">
            View All Projects
            <ArrowRight className="h-4 w-4" />
          </Button>
        </FadeIn>
      </Container>
    </section>
  );
}
