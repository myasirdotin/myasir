import { MessageCircle } from "lucide-react";
import { FacebookIcon, GithubIcon, InstagramIcon, LinkedinIcon } from "@/components/icons/brand-icons";
import type { SocialLink } from "@/types";

// Social links shown in the Footer and Contact page.
// TODO: replace each placeholder href below with your real profile URL.
export const socialLinks: SocialLink[] = [
  { name: "Facebook", href: "https://facebook.com/yourprofile", icon: FacebookIcon },
  { name: "Instagram", href: "https://instagram.com/yourprofile", icon: InstagramIcon },
  { name: "LinkedIn", href: "https://linkedin.com/in/yourprofile", icon: LinkedinIcon },
  { name: "GitHub", href: "https://github.com/yourusername", icon: GithubIcon },
  // WhatsApp: replace the number after wa.me/ with your full international number (no + or spaces).
  { name: "WhatsApp", href: "https://wa.me/911234567890", icon: MessageCircle },
];
