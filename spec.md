# Tru Best Bond Cleaning Brisbane

## Current State
- 10 suburb pages exist, each with ~400 words of content via SuburbPage.tsx + index.ts data
- Shared hero and second images (no branding on suburb images)
- SuburbPage has hero, paragraphs, key points checklist, and CTA
- HomePage has 12 FAQs
- No E-A-T (Experience, Authoritativeness, Expertise, Trust) signals on suburb pages

## Requested Changes (Diff)

### Add
- Branded suburb images with alt text (generate 2 new branded images for suburb pages)
- E-A-T content sections on SuburbPage: "Our Experience", "Why Trust Us", credentials/stats
- Local customer testimonial section on each suburb page
- New FAQ on HomePage: "How to find a reliable bond cleaning in your city"
- Meta keywords tag and additional meta information on suburb pages
- Stats bar (years experience, cleans done, guarantee, rating) on suburb pages

### Modify
- SuburbPage.tsx: Expand to ~1000 words by adding E-A-T sections, stats bar, testimonial, author bio
- index.ts: Expand paragraphs for each suburb to ~6-8 paragraphs (~600 words suburb-specific content)
- HomePage.tsx: Add new FAQ item about finding reliable bond cleaner in your city

### Remove
- Nothing removed

## Implementation Plan
1. Generate 2 new branded suburb images
2. Update SuburbPage.tsx to add stats bar, E-A-T trust sections, testimonial block, and author/expert bio
3. Update index.ts with expanded suburb data (more paragraphs, suburb-specific testimonial)
4. Add new FAQ item to HomePage.tsx faqItems array
