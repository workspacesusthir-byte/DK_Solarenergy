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
│   │   ├── api/              # Enquiry submission and authenticated CMS APIs
│   │   ├── cms/              # Private enquiry inbox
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

## Enquiry Inbox Setup

The homepage and contact form save enquiries to the MySQL `inquiries` table.
Each record includes its source (`home` or `contact`), submission time,
requested service, optional bill range, and a status for the CMS inbox.

Add these values to the ignored `.env.local` file:

```env
MYSQL_HOST=
MYSQL_PORT=3306
MYSQL_DATABASE=
MYSQL_USER=
MYSQL_PASSWORD=
CMS_ADMIN_USERNAME=
CMS_ADMIN_PASSWORD=
CMS_SESSION_SECRET=
```

Create a MySQL database and user in your hosting control panel, then grant the
user access to that database. Use the exact database host shown by your host;
`localhost` only works when the application runs on the same host. Import
[`database/create-inquiries.sql`](./database/create-inquiries.sql) into that
database using phpMyAdmin or your host's database tool. Keep database
credentials out of source control and never use a `NEXT_PUBLIC_` prefix.

Choose a unique CMS password and set `CMS_SESSION_SECRET` to a random value of
at least 32 characters. To generate one locally, run:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

The `/cms` inbox requires the CMS credentials and shows the latest 250
submissions. Configure the same environment variables in the production
hosting environment; local `.env.local` values are not deployed. Restart the
application after changing environment variables.

## Routes

- `/` — Public website homepage foundation
- `/about` — About DK Solar & Energy
- `/services` — Residential, commercial, industrial, and maintenance services
- `/projects` — Illustrative solar project concepts
- `/government-schemes` — Official solar support pathways for Odisha
- `/contact` — Solar consultation contact form
- `/cms` — Authenticated enquiry inbox for homepage and contact form submissions
