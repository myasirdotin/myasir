import { FlaskConical, ShoppingBag } from "lucide-react";
import type { Project } from "@/types";

// Projects shown on the Home (featured) and /projects pages.
// - Set `featured: true` to surface a project on the Home page (max 3 shown).
// - `demoUrl` / `githubUrl` are optional — add them when real links exist.
export const projects: Project[] = [
  {
    id: "khadeejah-of-kashmir",
    title: "The Khadeejah of Kashmir",
    description:
      "An ethical modest-fashion brand rooted in Kashmiri heritage, built around a measurement-based tailoring concept and honest, transparent commerce.",
    placeholderLabel: "The Khadeejah of Kashmir",
    placeholderIcon: ShoppingBag,
    techStack: ["Laravel 12", "Filament v3", "Tailwind CSS", "Alpine.js", "Livewire", "PostgreSQL"],
    demoUrl: "https://www.thekhadeejah.com",
    // TODO: add a public GitHub repo link here if you have one.
    featured: true,
  },
  {
    id: "personal-coding-experiments",
    title: "Personal Coding Experiments",
    description:
      "Small projects, prototypes, and experiments used to explore new tools and ideas — from UI components to automation scripts.",
    placeholderLabel: "Personal Coding Experiments",
    placeholderIcon: FlaskConical,
    techStack: ["JavaScript", "Next.js", "Tailwind CSS", "GitHub"],
    // TODO: add a live demo URL if one exists.
    // TODO: add a public GitHub repo link if one exists.
    featured: false,
  },
];
