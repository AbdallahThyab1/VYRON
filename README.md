# VYRON — Complete Website Redesign, Next.js Migration & Supabase Backend Integration

**"Driven by Vision. Built with the Process."**

Official institutional platform for **VYRON**, a multi-product technology company. Built with Next.js App Router, TypeScript, Tailwind CSS, Three.js / React Three Fiber, and integrated with the production Supabase PostgreSQL backend.

---

## 1. Project Overview

The VYRON platform serves as the public institutional face of VYRON, presenting:
- Company identity, vision, and building philosophy.
- Institutional paths: **VYRON Corporate** (product-building path) and **VYRON Club** (community & student path).
- The six specialized teams of VYRON Club integrated under `/en/club#teams` and `/ar/club#teams`.
- Culture framework and executive governance.
- Truthful contact inquiry processing.
- A private content governance and publishing console under `/admin`.

### Visual Direction: Obsidian Violet
- **Backgrounds:** Deep dark obsidian (`#090812`, `#110f1d`, `#171326`).
- **Accents:** Electric violet (`#a78bfa`, `#8b5cf6`, `#7c3aed`).
- **Interactive details:** Magnetic buttons, tilt cards with 3D perspective, cursor spotlight, smooth reveal animations, and atmospheric ambient gradients.
- **Three.js Scene:** Distorted icosahedron core, wireframe shells, orbital bodies, and particle field with WebGL fallback and `prefers-reduced-motion` compliance.

---

## 2. Next.js App Router Architecture

The project has been migrated from Vite SPA to Next.js App Router with TypeScript:

- **Server Components by Default:** Public content is retrieved and rendered on the server for performance, zero layout shift, and SEO.
- **Client Components on Demand:** Interactive cards, magnetic buttons, language switcher, mobile menu, Three.js 3D scenes, and forms.
- **Multilingual Routing:** Fully localized bilingual URLs (`/en`, `/ar`, `/en/about`, `/ar/about`, `/en/club#teams`, etc.) with correct HTML `lang`, `dir` (LTR/RTL), Cairo font for Arabic, and Inter for English.
- **Legacy Compatibility:** HashRedirectHandler seamlessly forwards legacy SPA hash links (`#/about`, `#/club#teams`) to the proper Next.js routes.
- **Session & Auth Middleware:** Edge middleware (`middleware.ts`) refreshes Supabase auth sessions and protects `/admin` routes.

---

## 3. Directory Structure

```
vyron-web/
├── .env.local                    # Local environment variables (git-ignored)
├── .env.example                  # Template with placeholders
├── middleware.ts                 # Next.js root middleware (session refresh & auth)
├── next.config.mjs               # Next.js configuration (Three.js transpile, image optimization)
├── tailwind.config.js            # Tailwind tokens for Obsidian Violet
├── tsconfig.json                 # TypeScript strict configuration
├── public/                       # Static brand logos and assets
│   ├── vyron-logo-circle-dark.png
│   └── vyron-logo-square-dark-for-upload.png
├── src/
│   ├── app/                      # Next.js App Router
│   │   ├── layout.tsx            # Root layout (Inter + Cairo fonts, metadataBase)
│   │   ├── globals.css           # Obsidian Violet design system & responsive styling
│   │   ├── page.tsx              # Root redirect (/ -> /en or /ar based on cookie)
│   │   ├── robots.ts             # Robots.txt configuration
│   │   ├── sitemap.ts            # Multilingual sitemap
│   │   ├── api/
│   │   │   └── contact/route.ts  # Truthful contact inquiry API handler
│   │   ├── [locale]/             # Public bilingual routes (/en and /ar)
│   │   │   ├── layout.tsx        # Locale shell (dir="ltr"|"rtl", header, footer, atmosphere)
│   │   │   ├── page.tsx          # Home page
│   │   │   ├── about/page.tsx    # About VYRON page
│   │   │   ├── corporate/page.tsx# VYRON Corporate page
│   │   │   ├── club/page.tsx     # VYRON Club page (contains id="teams")
│   │   │   ├── culture/page.tsx  # Our Culture page
│   │   │   └── contact/page.tsx  # Contact page
│   │   └── admin/                # Private Admin Console
│   │       ├── actions.ts        # Server actions for publishing/updating
│   │       ├── login/page.tsx    # Supabase Auth sign-in
│   │       └── (dashboard)/      # Protected dashboard route group
│   │           ├── layout.tsx    # Auth guard (redirects unauthenticated to /admin/login)
│   │           ├── page.tsx      # Overview & system stats
│   │           ├── teams/page.tsx# 6 Teams management & publication toggle
│   │           ├── org-units/    # Organization units hierarchy
│   │           ├── projects/     # Projects management
│   │           ├── events/       # Events management
│   │           ├── articles/     # News & publications
│   │           ├── media/        # Media assets
│   │           └── pages/        # Page sections
│   ├── components/
│   │   ├── brand/                # Logo, Atmosphere background
│   │   ├── ui/                   # TiltCard, MagneticButton, Reveal, Spotlight, SectionIntro
│   │   ├── navigation/           # SiteHeader, SiteFooter, LanguageSwitch, HashRedirectHandler
│   │   ├── three/                # Scene3D, InternalVisual (lazy-loaded dynamic canvas)
│   │   └── contact/              # Truthful ContactForm client component
│   ├── data/
│   │   └── content.ts            # Centralized bilingual copy, teams, ecosystem, and culture
│   ├── types/
│   │   └── database.ts           # Supabase database schema TypeScript types
│   └── utils/
│       └── supabase/
│           ├── client.ts         # Browser Supabase client (@supabase/ssr)
│           ├── server.ts         # Server Supabase client (@supabase/ssr with cookies)
│           ├── middleware.ts     # Middleware session updater
│           └── queries.ts        # Typed public content queries with verified fallbacks
└── archive/
    └── legacy_vite/              # Safely preserved original Vite source files
```

---

## 4. Installation & Getting Started

### Prerequisites
- Node.js `v20+` or `v24+`
- npm `v10+` or `v11+`

### Installation
```bash
npm install
```

### Environment Configuration
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

Fill in the Supabase keys:
```env
NEXT_PUBLIC_SUPABASE_URL=https://flqxnetyvrufoxcwfcaf.supabase.co
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_TbIgpeImXPfnjp55EZTdfg_CcaG556l
NEXT_PUBLIC_SITE_URL=https://vyron.tech
```

### Development
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 5. Build & Verification Commands

```bash
# Typecheck TypeScript codebase
npm run typecheck

# Build optimized production bundle
npm run build

# Start production server
npm run start
```

---

## 6. Supabase Integration & Data Safety

The platform is integrated with the existing active Supabase project (`flqxnetyvrufoxcwfcaf`).

### Preserved Database Baseline
- **PostgreSQL Version:** 17
- **Row Level Security (RLS):** Enabled and strictly enforced on all public tables.
- **Seeded Organization Units:** `vyron`, `vyron-corporate`, `vyron-club` (status: `draft`).
- **Seeded Specialized Teams:** The 6 teams (`technical-education-training`, `public-relations-partnerships`, `marketing-social-media`, `projects-events-management`, `cybersecurity`, `artificial-intelligence`) with operational status `active` and 28 assigned responsibilities (status: `draft`).
- **Data Protection:** No tables were dropped, reset, or overwritten. Existing records remain intact.
- **Publication Governance:** Public visitors only query records where `publication_status = 'published'`. When database records are in `draft`, the public website seamlessly renders the approved institutional source data, preventing blank pages while keeping drafts private until the Owner explicitly publishes them.

---

## 7. Admin Dashboard (`/admin`)

- **URL:** [http://localhost:3000/admin](http://localhost:3000/admin)
- **Security:** Protected on both the edge (`middleware.ts`) and server component level (`src/app/admin/(dashboard)/layout.tsx`). Any unauthenticated request is redirected to `/admin/login`.
- **Authentication:** Supabase Auth via email and password using the existing Owner account linked in `public.admin_users`.
- **Capabilities:**
  - View real-time database baseline statistics.
  - Review the six specialized teams and toggle publication status with instant cache revalidation (`revalidatePath`).
  - Manage organization units, projects, events, news, and media assets.

---

## 8. License & Brand Guidelines

All intellectual property, trademarks, wordmarks, and content are the sole property of **VYRON**.
Unauthorized reproduction or alteration of the brand identity is prohibited.
