import { FlaskConical, GraduationCap, ShoppingBag, ShoppingCart } from "lucide-react";
import type { Project } from "@/types";

// Projects shown on the Home (featured) and /projects pages.
// - Set `featured: true` to surface a project on the Home page (max 3 shown).
// - `demoUrl` / `githubUrl` are placeholders — replace with real links.
//   To hide a button entirely, remove the corresponding property.
export const projects: Project[] = [
  {
    id: "khadeejah-of-kashmir",
    title: "The Khadeejah of Kashmir",
    description:
      "An ethical modest-fashion brand rooted in Kashmiri heritage, built around a measurement-based tailoring concept and honest, transparent commerce.",
    placeholderLabel: "The Khadeejah of Kashmir",
    placeholderIcon: ShoppingBag,
    techStack: ["Next.js", "Tailwind CSS", "React", "Vercel"],
    demoUrl: "https://www.thekhadeejah.com",
    // TODO: add a GitHub repo link if this project's code is public.
    githubUrl: "https://github.com/yourusername",
    featured: true,
  },
  {
    id: "ecommerce-platform",
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with product catalogues, cart and checkout flows, and an admin dashboard for managing orders and inventory.",
    placeholderLabel: "E-Commerce Platform",
    placeholderIcon: ShoppingCart,
    techStack: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    // TODO: replace with a live demo URL.
    demoUrl: "#",
    // TODO: replace with the project's GitHub repo URL.
    githubUrl: "https://github.com/yourusername",
    featured: true,
  },
  {
    id: "educational-projects",
    title: "Educational Projects",
    description:
      "A collection of teaching aids, interactive lessons, and computer-literacy tools built to help students learn programming and digital skills.",
    placeholderLabel: "Educational Projects",
    placeholderIcon: GraduationCap,
    techStack: ["HTML", "CSS", "JavaScript", "PHP"],
    // TODO: replace with a live demo URL.
    demoUrl: "#",
    // TODO: replace with the project's GitHub repo URL.
    githubUrl: "https://github.com/yourusername",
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
    // TODO: replace with a live demo URL.
    demoUrl: "#",
    // TODO: replace with the project's GitHub repo URL.
    githubUrl: "https://github.com/yourusername",
    featured: false,
  },
];
