# DK Solar & Energy

Next.js App Router foundation for the **DK Solar & Energy** corporate website, built with TypeScript and Tailwind CSS.

## Tech Stack

- **Framework:** Next.js (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS v4 with custom DK Solar & Energy brand theme tokens
- **Typography:** Playfair Display & Montserrat via `next/font/google`
- **Icons:** Lucide React

## Brand Palette

| Token | Hex | Usage |
| --- | --- | --- |
| `brand-brown` | `#40160D` | Primary deep earth accent & headings |
| `brand-green` | `#617D36` | Secondary nature accent & calls to action |
| `brand-charcoal` | `#121212` | Primary body text & dark surfaces |
| `brand-white` | `#FFFFFF` | Clean elevated surfaces |
| `brand-ivory` | `#F8F6EF` | Primary soft warm canvas |

## Project Structure

```text
├── public/
│   └── images/
│       ├── brand/            # Brand logos
│       ├── solar-panels/     # Solar solution photography
│       └── projects/         # Featured project photography
├── src/
│   ├── app/
│   │   ├── (website)/        # Public corporate website routes
│   │   │   ├── layout.tsx
│   │   │   └── page.tsx
│   │   ├── cms/              # Future admin CMS route placeholder
│   │   │   └── page.tsx
│   │   ├── globals.css       # Tailwind v4 imports & brand theme tokens
│   │   └── layout.tsx        # Root layout with Google Fonts & metadata
│   ├── components/
│   │   ├── shared/           # Reusable UI primitives (Container, etc.)
│   │   └── home/             # Future homepage section components
│   ├── config/               # Brand, site metadata, and navigation config
│   ├── data/                 # Centralized CMS-ready page content
│   ├── hooks/                # Reusable client hooks
│   ├── lib/                  # Shared utilities (cn, GSAP setup)
│   ├── server/               # Future backend layer
│   │   ├── services/
│   │   ├── repositories/
│   │   └── validators/
│   └── types/                # Shared TypeScript interfaces
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
└── package.json
```

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```
   The app runs on `http://localhost:3000`.

3. Type-check and build for production:
   ```bash
   npm run lint
   npm run build
   npm run start
   ```

## Routes

- `/` — Public website homepage foundation
- `/about` — About DK Solar & Energy
- `/services` — Residential, commercial, industrial, and maintenance services
- `/projects` — Illustrative solar project concepts
- `/government-schemes` — Official solar support pathways for Odisha
- `/contact` — Solar consultation contact form
- `/cms` — CMS workspace placeholder for future phases
