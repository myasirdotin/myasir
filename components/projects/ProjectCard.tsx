import { ExternalLink } from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import { ImagePlaceholder } from "@/components/shared/ImagePlaceholder";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import type { Project } from "@/types";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <Card className="flex h-full flex-col overflow-hidden">
      <ImagePlaceholder
        icon={project.placeholderIcon}
        label={project.placeholderLabel}
        aspect="video"
        className="rounded-b-none"
      />
      <div className="flex flex-1 flex-col gap-4 p-6">
        <h3 className="font-display text-xl font-semibold text-foreground">{project.title}</h3>
        <p className="text-sm text-foreground/70">{project.description}</p>
        <div className="flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <Badge key={tech}>{tech}</Badge>
          ))}
        </div>
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {project.demoUrl && (
            <Button href={project.demoUrl} variant="primary" size="sm">
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </Button>
          )}
          {project.githubUrl && (
            <Button href={project.githubUrl} variant="secondary" size="sm">
              <GithubIcon className="h-4 w-4" />
              GitHub
            </Button>
          )}
        </div>
      </div>
    </Card>
  );
}
