import { MessageCircle } from "lucide-react";
import type { SocialLink } from "@/types";

// Social links shown in the Footer and Contact page.
//
// TODO: add real profile URLs for these, then add them back to the array
// below (icons are available in @/components/icons/brand-icons):
//   - Facebook  (FacebookIcon)
//   - Instagram (InstagramIcon)
//   - LinkedIn  (LinkedinIcon)
//   - GitHub    (GithubIcon)
export const socialLinks: SocialLink[] = [
  { name: "WhatsApp", href: "https://wa.me/919797966878", icon: MessageCircle },
];
