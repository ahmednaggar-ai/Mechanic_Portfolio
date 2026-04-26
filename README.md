# Kirolos portfolio

Personal portfolio site for **Kirolos Moqbel Morris Abdelnour** (كيرلس مقبل موريس عبدالنور), built with [Next.js](https://nextjs.org) (App Router), TypeScript, and Tailwind CSS v4.

## Features

- **Bilingual UI**: Arabic (default) and English — routes `/ar` and `/en`; `/` redirects to `/ar`.
- **Content in one place**: copy and structure live in `src/lib/portfolio-content.ts`.
- **Sections**: hero, about & skills, experience slider, education, highlight, contact (WhatsApp, email, maps).
- **CV download**: static file from `public/` (`Kirlos_Mokbel_CV.docx`).
- **Profile photo**: `public/d52b7765-85e5-4e1d-8571-4d2a7d0d7d01.jpg` (see `ProfilePhoto` default in `src/components/profile-photo.tsx`).
- **SEO**: per-locale metadata and JSON-LD `Person` schema on the page.

## Requirements

- Node.js 20+ (recommended)
- npm (or pnpm / yarn)

## Scripts

| Command        | Description              |
| -------------- | ------------------------ |
| `npm run dev`  | Start dev server         |
| `npm run build`| Production build         |
| `npm run start`| Run production server    |
| `npm run lint` | ESLint                   |

## Getting started

```bash
cd kirolos-portfolio
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — you will be redirected to [http://localhost:3000/ar](http://localhost:3000/ar).

## Project structure (high level)

```
src/
  app/
    layout.tsx          # Root layout, fonts (Tajawal + Inter)
    page.tsx            # Redirects to /ar
    globals.css         # Global + component styles
    [locale]/page.tsx   # Locale route + metadata
  components/
    portfolio-page.tsx  # Main page layout & sections
    portfolio-navbar.tsx
    experience-slider.tsx
    profile-photo.tsx
    contact-icons.tsx
    locale-switcher.tsx
  lib/
    i18n.ts             # Locales: ar | en
    portfolio-content.ts  # All copy + experiences + education
    whatsapp.ts         # wa.me URL helper
public/
  Kirlos_Mokbel_CV.docx
  d52b7765-85e5-4e1d-8571-4d2a7d0d7d01.jpg   # profile image
```

## Customizing content

1. **Text, jobs, skills, hero stats**: edit `src/lib/portfolio-content.ts` for `ar` and `en`.
2. **CV file**: replace `public/Kirlos_Mokbel_CV.docx` and keep `cvFile` in `portfolio-content.ts` in sync if you rename it.
3. **Photo**: replace the image in `public/` and update the default `src` in `src/components/profile-photo.tsx` if the filename changes.

## Deploy

Build locally before deploy:

```bash
npm run build
```

Deploy on [Vercel](https://vercel.com), Netlify, or any host that supports Next.js. Set the project root to `kirolos-portfolio` if the repo contains other folders.

## License

Private project — rights belong to the portfolio owner unless stated otherwise.
