# Joyous Fashion Store

Modern Next.js storefront for Joyous Fashion Store.

## Tech Stack

- Next.js
- React
- TypeScript
- Tailwind CSS
- GSAP and Framer Motion

## Local Development

```bash
cd "C:\Users\Administrator\Documents\joyous sore\joyous-fashion-store\joyous-fashion"
npm install
npm run dev
```

Open:

- http://localhost:3000

## Production Build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Import the repo into Vercel.
3. Use the default Next.js settings.
4. Set the root directory to `joyous-fashion` if Vercel does not detect it automatically.

## Project Notes

- The homepage is assembled from reusable sections in `src/components`.
- Contact details are defined in `src/components/layout/Footer.tsx`.
- The app uses remote images from Unsplash through `next.config.mjs`.
