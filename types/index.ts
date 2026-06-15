import type { ComponentType, SVGProps } from "react";

/** Matches lucide-react icons as well as custom inline SVG icon components. */
export type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

export interface NavItem {
  label: string;
  href: string;
}

export interface SocialLink {
  name: string;
  href: string;
  icon: IconComponent;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  placeholderLabel: string;
  placeholderIcon: IconComponent;
  techStack: string[];
  demoUrl?: string;
  githubUrl?: string;
  featured?: boolean;
}

export interface ValueItem {
  title: string;
  description: string;
  icon: IconComponent;
}
