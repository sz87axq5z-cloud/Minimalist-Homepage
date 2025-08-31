# Minimalist Studio — Corporate Website

A minimal, monochrome corporate website built with Next.js 14 (App Router), TypeScript, Tailwind CSS, and lightweight UI components.

## Tech Stack
- Next.js 14 (App Router)
- TypeScript
- Tailwind CSS
- Radix UI (Accordion) / small custom UI components

## Requirements
- Node.js v18+
- pnpm (recommended)

## Getting Started
```bash
pnpm install
pnpm dev
```

Then open http://localhost:3000

## Environment Variables
Create `.env.local` from `.env.example`.
- SLACK_WEBHOOK_URL (optional): Slack incoming webhook URL
- NEXT_PUBLIC_YT_API_KEY (optional)
- NEXT_PUBLIC_YT_CHANNEL_ID (optional)

## Scripts
- `pnpm dev` — start dev server
- `pnpm build` — production build
- `pnpm start` — start production server
- `pnpm lint` — run next lint

## Deployment
- Recommended: Vercel
- Includes `robots.ts` and `sitemap.ts`

## Customize
- Edit constants in `lib/site.ts` (company name, domain, tagline, contacts, featured videos)
- Replace assets in `public/` (logo.svg, og.png, favicon)
- Adjust styles in `app/globals.css` and Tailwind tokens in `tailwind.config.ts`

## Contact
See `/contact` page or update `SITE.CONTACT_EMAIL` in `lib/site.ts`.
