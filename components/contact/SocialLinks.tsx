import { socialLinks } from "@/data/social";

export function SocialLinks() {
  return (
    <ul className="flex flex-wrap gap-3">
      {socialLinks.map((link) => {
        const Icon = link.icon;
        return (
          <li key={link.name}>
            <a
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={link.name}
              className="flex h-11 w-11 items-center justify-center rounded-full border text-foreground/70 transition-colors hover:border-gold hover:text-emerald dark:hover:text-gold-soft"
            >
              <Icon className="h-5 w-5" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
