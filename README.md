# Pralipta Swain — Portfolio

A modern, dark-themed portfolio built with Next.js 14, Tailwind CSS, and Framer Motion. Designed to attract freelance clients.

## Sections

- **Hero** — Clear value proposition with primary CTAs
- **Stats** — Social proof at a glance
- **About** — Personal story & highlights
- **Services** — 6 packaged offerings with indicative pricing
- **Skills** — Tech stack grouped by category
- **Projects** — Case studies with impact metrics
- **Process** — 4-step client journey
- **Testimonials** — Client quotes with ratings
- **Contact** — Email, call booking, and social links

## Quick Start

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view it.

## Build & Deploy

```bash
npm run build
npm start
```

Deploy easily to [Vercel](https://vercel.com), [Netlify](https://netlify.com), or any Node hosting.

## Customize

Edit the text in these files to make it yours:

| Section | File |
|---------|------|
| Metadata / SEO | `app/layout.js` |
| Hero copy, social links | `components/Hero.js` |
| Stats numbers | `components/Stats.js` |
| About bio | `components/About.js` |
| Services & pricing | `components/Services.js` |
| Skills list | `components/Skills.js` |
| Project case studies | `components/Projects.js` |
| Process steps | `components/Process.js` |
| Testimonials | `components/Testimonials.js` |
| Email, calendly, location | `components/Contact.js` |

### Replace placeholder links

Search for these and replace with your own:

- `swainpralipta0@gmail.com` — your real email (already set)
- `https://github.com/Spralipta783` — GitHub (already set)
- `https://www.linkedin.com/in/pralipta-swain` — LinkedIn (already set)
- `https://calendly.com/` — your booking link
- `/resume.pdf` — add your resume PDF to `public/resume.pdf`

### Colors

Tweak the accent colors in `tailwind.config.js` under `theme.extend.colors.accent`.

## Tech

- Next.js 14 (App Router)
- Tailwind CSS
- Framer Motion
- Lucide React (icons)
