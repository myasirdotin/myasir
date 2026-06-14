import { Hero } from "@/components/home/Hero";
import { FeaturedProjects } from "@/components/home/FeaturedProjects";
import { StatsSection } from "@/components/home/StatsSection";
import { BlogPlaceholder } from "@/components/shared/BlogPlaceholder";
import { TestimonialsSection } from "@/components/shared/TestimonialsSection";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <FeaturedProjects />
      <TestimonialsSection />
      <BlogPlaceholder />
    </>
  );
}
