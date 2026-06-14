# Yasir Rasool — Personal Portfolio

A modern, mobile-first portfolio for **Yasir Rasool** — Computer Teacher,
Entrepreneur, and Founder of [The Khadeejah of Kashmir](https://www.thekhadeejah.com),
based in Srinagar, Jammu & Kashmir, India.

Built with Next.js (App Router), TypeScript, and Tailwind CSS, with dark/light
mode, subtle animations, and full SEO support. Designed to be edited easily —
most content lives in plain TypeScript files under `data/`.

## Tech Stack

- [Next.js](https://nextjs.org) (App Router) + [React](https://react.dev) + TypeScript
- [Tailwind CSS v4](https://tailwindcss.com) (CSS-first theme in `app/globals.css`)
- [next-themes](https://github.com/pacocoursey/next-themes) for dark/light mode
- [motion](https://motion.dev) for animations
- [lucide-react](https://lucide.dev) for icons

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

Other useful commands:

```bash
npm run build   # production build
npm run start   # run the production build locally
npm run lint    # run ESLint
```

## Project Structure

```
app/                  Pages (App Router) — one folder per route
components/
  layout/             Navbar, mobile nav, footer, scroll progress, back-to-top
  theme/              Dark/light mode toggle
  ui/                 Reusable building blocks (Button, Card, Badge, etc.)
  home/, about/,
  khadeejah/, skills/,
  projects/, contact/ Page-specific sections
  shared/             Components shared across pages
  seo/                JSON-LD structured data helper
data/                 All editable site content (see below)
lib/                  Small utilities (class names, metadata helpers)
types/                Shared TypeScript types
public/               Static assets (icon, placeholder/resume notes)
```

## Updating Content

Almost everything you'd want to change lives in `data/`, as plain
TypeScript objects/arrays — no need to touch components for routine updates:

| File | Controls |
| --- | --- |
| `data/site.ts` | Name, title, description, email, location, tagline, intro, footer tagline, and the site URL used for SEO |
| `data/navigation.ts` | Items in the navbar and mobile menu |
| `data/social.ts` | Social links (Facebook, Instagram, LinkedIn, GitHub, WhatsApp) — **replace the placeholder URLs** with your real profiles |
| `data/skills.ts` | Skill cards shown on the `/skills` page |
| `data/projects.ts` | Project cards on the Home and `/projects` pages — set `featured: true` to show a project on the Home page (max 3), and add/remove `demoUrl` / `githubUrl` to control which buttons appear |
| `data/timeline.ts` | "Professional Journey" entries on the About page |
| `data/stats.ts` | Quick statistics on the Home page |
| `data/testimonials.ts` | Placeholder testimonials — replace with real feedback when available |
| `data/khadeejah.ts` | All content for the "The Khadeejah of Kashmir" page (story, vision, values, tailoring concept, website URL) |

## Images

The site currently uses generated gradient placeholders
(`components/shared/ImagePlaceholder.tsx`) instead of photos, so it looks
complete out of the box with no large assets to manage.

To add real images later, drop files into `public/images/placeholders/`
(see the README there for suggested filenames and sizes) and swap the
relevant `<ImagePlaceholder />` for a Next.js `<Image />`.

## Resume

The "Resume" buttons in the navbar link to `/resume/resume.pdf`. Add your
resume as `public/resume/resume.pdf` to enable the download — see
`public/resume/README.md`.

## Contact Form

The contact form on `/contact` posts to `app/api/contact/route.ts`, which
validates the submission and logs it server-side, returning a success
response. No email service is configured by default, so nothing needs to be
set up to deploy.

To receive real emails, the route includes a commented-out example using
[Resend](https://resend.com):

1. `npm install resend`
2. Uncomment the Resend block in `app/api/contact/route.ts`
3. Add `RESEND_API_KEY` as an environment variable in your **Vercel project
   settings** (Project → Settings → Environment Variables) — never commit
   real API keys to this repository
4. `.env.example` documents the variable for local development (copy it to
   `.env.local`, which is gitignored)

## Dark / Light Mode

Theme switching is handled by `next-themes` (`app/providers.tsx`), with a
toggle in the navbar. It defaults to the user's system preference and
persists their choice.

## SEO

- Per-page metadata (titles, descriptions, Open Graph, Twitter cards) via
  `lib/metadata.ts` and each page's `metadata` export
- JSON-LD structured data: `Person` schema (root layout) and `Organization`
  schema (Khadeejah page)
- `app/sitemap.ts` and `app/robots.ts` generate `/sitemap.xml` and
  `/robots.txt`
- `app/opengraph-image.tsx` generates a branded social preview image

### Changing the domain

The site URL is set in `data/site.ts` (`siteConfig.url`, currently
`https://www.myasir.in`) and is used for `metadataBase`, the sitemap,
`robots.txt`, and JSON-LD. Update it there if the domain changes — no other
files need to change.

## Deploying to Vercel

1. Push this repository to GitHub (already done if you're reading this on
   GitHub).
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Vercel will auto-detect Next.js — no configuration is required.
4. (Optional) Add the `RESEND_API_KEY` environment variable if you've enabled
   the email integration above.
5. Click **Deploy**.

Every push to the main branch will trigger a new deployment automatically.
