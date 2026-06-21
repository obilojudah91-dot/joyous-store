# Joyous Fashion Store

Premium fashion storefront built with Next.js, React, TypeScript, and Tailwind CSS.

## Overview

Joyous Fashion Store is a modern landing page for a fashion brand in Asaba, Nigeria. It uses smooth motion, strong visual hierarchy, and reusable sections to create a polished shopping experience.

## Live Demo

- Vercel deployment: add your live URL here after publishing
- GitHub repo: `https://github.com/obilojudah91-dot/joyous-store.git`

## Features

- Animated hero and section transitions
- Custom cursor and smooth scrolling
- Responsive layout for desktop and mobile
- Reusable section-based component structure
- SEO metadata and social sharing tags
- Remote image support for branded visuals

## Tech Stack

- Next.js 16
- React 18
- TypeScript
- Tailwind CSS
- GSAP
- Framer Motion
- Lenis

## Project Structure

- `src/app` - app layout, metadata, and homepage entry
- `src/components/layout` - navigation and footer
- `src/components/sections` - homepage content sections
- `src/components/ui` - shared UI helpers and motion utilities
- `src/lib` - utility helpers

## Local Development

```bash
cd "C:\Users\Administrator\Documents\joyous sore\joyous-fashion-store\joyous-fashion"
npm install
npm run dev
```

Then open:

- `http://localhost:3000`

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import the repo into Vercel.
3. Leave the framework preset as Next.js.
4. Set the root directory to `joyous-fashion` if Vercel does not auto-detect it.
5. Deploy with the default build command and output settings.

## Notes

- Contact details are configured in `src/components/layout/Footer.tsx`.
- Remote image domains are configured in `next.config.mjs`.
- The root-level `package-lock.json` was removed so the app folder is the only source of truth.
