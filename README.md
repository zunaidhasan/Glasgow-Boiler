# The Glasgow Boiler Company — Homepage Mockup

A high-fidelity, conversion-focused homepage mockup for **The Glasgow Boiler Company**
([theglasgowboilercompany.com](https://theglasgowboilercompany.com/)), built from the client's
detailed section brief and a supplied design reference (navy `#002448` + vivid orange `#fc6000`).

All content, logos, badges and photos are real assets from the company's own website —
packages and pricing (£2,250 / £2,550 / £2,950), Trustpilot 4.9/5 from 2,200+ reviews,
Worcester & Ideal Diamond Installer badges, Which? Trusted Trader, real team photos, and the
genuine contact details (0141 280 9606 · 20–23 Woodside Place, Glasgow G3 7QL).

## Tech stack

- **React 19** + **TypeScript**
- **Vite 7** (single-file production build via `vite-plugin-singlefile`)
- **Tailwind CSS 4** (CSS-first `@theme` design tokens)
- **lucide-react** icons

## Getting started

```bash
npm install      # install dependencies
npm run dev      # dev server with live reload
npm run build    # production build → dist/index.html (fully self-contained)
npm run preview  # serve the production build locally
```

## Project structure

```
├── index.html                  # Page shell + SEO meta
├── public/
│   └── images/                 # Real assets from theglasgowboilercompany.com
├── src/
│   ├── index.css               # Design system: palette, fonts, animations, grain texture
│   ├── main.tsx
│   ├── App.tsx                 # Section order
│   └── components/
│       ├── Header.tsx          # Sticky header + navy utility bar + mobile menu
│       ├── MobileBottomBar.tsx # Sticky mobile Call Now / Get Quote bar
│       ├── Hero.tsx            # Navy hero, orange CTAs, floating cards
│       ├── TrustBar.tsx        # Accreditation logo strip
│       ├── QuoteCalculator.tsx # Interactive 4-step quote tool + orange price panel
│       ├── WhyChooseUs.tsx     # 6 benefit cards
│       ├── Packages.tsx        # 3 real boiler packages, featured card
│       ├── HowItWorks.tsx      # 4-step process
│       ├── Installations.tsx   # Recent jobs with locations
│       ├── Reviews.tsx         # Navy band, real reviews, rating breakdown
│       ├── Areas.tsx           # Coverage list + custom SVG Glasgow map
│       ├── Finance.tsx         # 0% finance panel
│       ├── FAQ.tsx             # 6-question accordion
│       ├── FinalCTA.tsx        # Full-bleed orange conversion band
│       └── Footer.tsx          # Navy footer with orange contact panel
└── scripts/                    # Node helpers used during design iteration
```

## Design system

Design tokens live in `src/index.css` under `@theme`:

| Token | Value | Usage |
| --- | --- | --- |
| `brand-ink` | `#002448` | Headlines, dark sections |
| `brand-dark` | `#001830` | Footer |
| `brand-deep` | `#03335f` | Navy panels |
| `brand` | `#0e4d84` | Fills, icon squares, bars |
| `accent` | `#fc6000` | All CTAs, stars, highlights |
| `brand-mist` / `brand-fog` | `#e3eef6` / `#f3f8fb` | Light section tints |

Display font is **Fraunces** (serif headlines); body is **Plus Jakarta Sans**.

## Deploy

The production build is a single self-contained `dist/index.html` (JS + CSS inlined) with images
served from `public/images/`. Drop the `dist/` folder on any static host — Netlify, Vercel,
GitHub Pages, S3 — or hand the single file to the client as an email-able preview.

## Notes

- The quote calculator is a front-end mockup (steps are clickable for demo purposes); it is not
  wired to a backend.
- Phone/email links use real `tel:` / `mailto:` hrefs.
- `scripts/` contains one-off pixel-analysis helpers used to match the supplied design reference;
  they are not part of the app build.
