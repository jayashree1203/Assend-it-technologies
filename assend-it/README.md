# Assend IT Technologies — Website

Production-ready marketing site for **Assend IT Technologies**, built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and Framer Motion.

## Stack
- Next.js 14 (App Router) + TypeScript
- Tailwind CSS (custom brand tokens in `tailwind.config.ts`)
- Framer Motion (scroll reveals, hero trace-line animation, accordions)
- lucide-react (icons)

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build for production

```bash
npm run build
npm start
```

## Project structure

```
app/
  layout.tsx          Root layout — fonts, metadata, Navbar/Footer
  page.tsx            Home
  about/               About
  services/            Services
  student-projects/    Student Projects
  ieee-support/        IEEE Support
  portfolio/           Portfolio
  blog/                Blog
  careers/             Careers
  contact/             Contact (form)
  faq/                 FAQ (accordion)
  sitemap.ts           Auto-generated sitemap.xml
  robots.ts            robots.txt
components/            Reusable UI (Navbar, Footer, Reveal, Shared sections, etc.)
lib/site.ts            Central content/config: nav links, services, FAQs, copy
public/logo.png         Official brand logo (transparent PNG)
```

## Brand
- Name: Assend IT Technologies
- Tagline: Building Innovative Digital Solutions
- Colors: Ink navy `#04081F`, Signal blue `#1B54E8`, Paper `#F7F8FB`
- Fonts: Space Grotesk (display), Inter (body), JetBrains Mono (labels/eyebrows)
- Contact: assendit.tech@gmail.com · Instagram @assend_2026

## Notes
- Update `site.url` in `lib/site.ts` before deploying (used for canonical URLs, sitemap, and Open Graph tags).
- The contact form opens the user's email client via `mailto:`. Swap `ContactForm.tsx`'s `handleSubmit` for an API route or form service (e.g. Formspree, Resend) if you want server-side email delivery.
- All content in `lib/site.ts` (services, FAQs, blog posts, jobs, student domains) is easily editable in one place.
