# Arokiya Gym & Fitness Studio — Production & Deployment Guide

## 1. Environment Variables
Copy `.env.example` to `.env.local` (or configure in Vercel / Netlify / Node hosting):

- `NEXT_PUBLIC_SITE_URL`: Canonical production domain (e.g. `https://arokiyagym.com`).
- `GOOGLE_PLACES_API_KEY` & `GOOGLE_PLACE_ID`: Optional Google Business Profile / Places API (v1) credentials to stream verified live Google rating, review count, and horizontal review cards via `/api/reviews`.
- `INSTAGRAM_ACCESS_TOKEN`: Optional Instagram Graph API token for live `@arokiyaabdul` media sync via `/api/instagram`.
- `SUPABASE_URL` & `SUPABASE_SERVICE_ROLE_KEY`: Optional Supabase database persistence for `/api/enquiry` (expects a `membership_enquiries` table with `name`, `phone`, `goal`, `preferred_time`, `message`, `source`).

## 2. Media Library Structure
Optimized `.webp` and `.avif` official Arokiya assets are stored in:
- `public/images/arokiya/hero/`
- `public/images/arokiya/founder/`
- `public/images/arokiya/interior/`
- `public/images/arokiya/equipment/`
- `public/images/arokiya/training/`
- `public/images/arokiya/members/`
- `public/images/arokiya/events/`
- `public/images/arokiya/branding/`

Video slots ready for owner-supplied clips:
- `public/videos/arokiya/hero/`
- `public/videos/arokiya/training/`
- `public/videos/arokiya/reels/`
- `public/videos/arokiya/events/`

## 3. Commands
```bash
npm install
npm run lint
npx tsc --noEmit
npm run build
npm run start
```
