# Tru Best Bond Cleaning Brisbane

## Current State
The site has 7 pages: Home, Bond Cleaning, End of Lease, Carpet Cleaning, Oven Cleaning, Window Cleaning, Contact. It uses TanStack Router, React, Tailwind CSS with an OKLCH design system, and a `useMetaTags` hook for SEO meta tags.

## Requested Changes (Diff)

### Add
- 10 Brisbane suburb pages with SEO-optimised content (~400 words each), written in simple Australian English (10-year-old reading level)
- Each suburb page: title tag, meta description, canonical URL, OG tags
- Each suburb page: at least one image with descriptive alt text
- A "Suburbs We Serve" section on the HomePage linking to all suburb pages
- Routes for all 10 suburb pages in App.tsx

Suburbs:
1. Paddington — /bond-cleaning-paddington
2. Fortitude Valley — /bond-cleaning-fortitude-valley
3. South Brisbane — /bond-cleaning-south-brisbane
4. Newstead — /bond-cleaning-newstead
5. Chermside — /bond-cleaning-chermside
6. Mount Gravatt — /bond-cleaning-mount-gravatt
7. Indooroopilly — /bond-cleaning-indooroopilly
8. Toowong — /bond-cleaning-toowong
9. Carindale — /bond-cleaning-carindale
10. Woolloongabba — /bond-cleaning-woolloongabba

### Modify
- HomePage.tsx: add a "Suburbs We Serve" section with a card/grid linking to all 10 suburb pages (for SEO internal linking)
- App.tsx: register all 10 new suburb routes

### Remove
- Nothing

## Implementation Plan
1. Create shared suburb page component template (SuburbPage.tsx) that accepts suburb-specific props
2. Create individual suburb page files (or one file with per-suburb data) for all 10 suburbs
3. Update App.tsx with 10 new routes
4. Update HomePage.tsx with a "Suburbs We Serve" grid section linking to all suburb pages
5. Use existing `/assets/generated/hero-bond-cleaning.dim_1200x600.jpg` as the suburb hero image and generate 1-2 additional suburb-specific images for variety
6. Apply useMetaTags to each suburb page with unique title, description, and canonical URL
