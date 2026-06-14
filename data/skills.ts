import {
  Braces,
  Briefcase,
  Code2,
  Database,
  FileCode,
  GraduationCap,
  Globe,
  Palette,
  Plane,
  Triangle,
  Wind,
} from "lucide-react";
import { GithubIcon } from "@/components/icons/brand-icons";
import type { Skill } from "@/types";

// Skills shown as cards on the /skills page.
// Add, remove, or re-categorize entries here.
export const skills: Skill[] = [
  { name: "Web Development", icon: Globe, category: "Development" },
  { name: "JavaScript", icon: Braces, category: "Development" },
  { name: "HTML", icon: Code2, category: "Development" },
  { name: "CSS", icon: Palette, category: "Development" },
  { name: "Tailwind CSS", icon: Wind, category: "Development" },
  { name: "PHP", icon: FileCode, category: "Development" },
  { name: "MySQL", icon: Database, category: "Development" },
  { name: "GitHub", icon: GithubIcon, category: "Tools & Platforms" },
  { name: "Vercel", icon: Triangle, category: "Tools & Platforms" },
  { name: "Teaching", icon: GraduationCap, category: "Professional" },
  { name: "Business Management", icon: Briefcase, category: "Professional" },
  { name: "Travel Industry", icon: Plane, category: "Professional" },
];
