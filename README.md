# いすえらび.jp — シニア・介護者のための椅子選びガイド

Production-ready, SEO-friendly affiliate content website helping older adults in Japan (and their caregivers) choose the right chair for aging-related needs.

## Tech Stack

- **Next.js 16** (App Router) + TypeScript
- **Tailwind CSS** v4
- Static Site Generation (SSG) for all content pages
- No database — typed local data files
- Deployable to Vercel out of the box

## Getting Started

```bash
# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment Variables

| Variable | Description |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL |
| `NEXT_PUBLIC_AMAZON_TAG` | Amazon Associates tracking tag |
| `NEXT_PUBLIC_RAKUTEN_ID` | Rakuten affiliate ID |

Affiliate IDs are appended centrally in `lib/affiliateLinks.ts` — never hardcode them in content.

## Site Structure

| Route | Description |
|---|---|
| `/` | Home — value prop, entry to chair finder |
| `/chair-finder` | Interactive quiz → ranked chair type recommendations |
| `/chairs` | Chair type guide index |
| `/chairs/[slug]` | Individual chair type guides with product comparisons |
| `/articles` | Editorial article index |
| `/articles/[slug]` | Long-form buying guides |
| `/about` | About / who we are (trust & transparency) |
| `/disclosure` | Affiliate disclosure (FTC / 景表法) |
| `/contact` | Contact form |
| `/privacy` | Privacy policy |
| `/terms` | Terms of use |

## Key Design Principles

1. **Original content first** — every page provides real value even if all affiliate links are removed
2. **Accessibility (WCAG AA)** — 18px+ base font, font-size control, 44px tap targets, keyboard nav, high contrast, `prefers-reduced-motion`
3. **Clear affiliate disclosure** — near every product link, not just in the footer
4. **Price bands only** — never hardcode exact prices as facts

## Adding Products

Edit `data/products.ts`. All products are typed and centralized. Affiliate URLs are transformed via `lib/affiliateLinks.ts`.

## Adding Chair Types

Edit `data/chairTypes.ts`, then create product entries that reference the new type ID.

## Adding Articles

1. Add metadata to `data/articles.ts`
2. Create a content component in `content/articles/`
3. Register it in `CONTENT_MAP` in `app/articles/[slug]/page.tsx`

## Deploy to Vercel

```bash
npx vercel
```

Or connect the GitHub repository in the Vercel dashboard. Set the environment variables in Project Settings → Environment Variables.
