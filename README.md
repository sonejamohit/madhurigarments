# Madhuri Garments — Storefront Foundation

Contemporary men's athleisure and everyday casualwear storefront for **Madhuri Garments** (Indore, Madhya Pradesh, India).

> **Tagline:** *Style that fits your budget.*
> **Scope:** Foundation Phase — Storefront UI, responsive layouts, centralised brand & demo catalog data, and local demo shopping bag state. No backend, authentication, or payment gateway is configured yet.

---

## Tech Stack

- **React 19** + **TypeScript**
- **Vite 6** (`@vitejs/plugin-react`)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **React Router DOM v7**
- **Framer Motion** (restrained editorial transitions)
- **Lucide React** (minimalist UI icons)

---

## Design Tokens

| Token     | Hex       | Usage |
| --------- | --------- | ----- |
| Ivory     | `#F4F0E9` | Primary page canvas |
| Charcoal  | `#171717` | Primary typography, CTA buttons, footer |
| Stone     | `#DED5C8` | Hairline borders, subtle surfaces |
| Muted Olive | `#817D6D` | Eyebrow labels, metadata accents |
| White     | `#FFFFFF` | Elevated cards and form surfaces |

Typography uses **Cormorant Garamond** for editorial headings and **Manrope** for body copy (loaded via Google Fonts in `index.html`).

---

## Project Structure

```text
src/
  assets/         # Bundled SVG brand assets
  components/     # Reusable UI primitives & storefront modules
  config/         # Centralised brand settings (brand.ts) & media paths (media.ts)
  data/           # Foundation demo categories & product catalog
  hooks/          # Local demo bag context/state (useCart.tsx)
  pages/          # Route pages (Home, Shop, ProductDetail, Wholesale, About, Contact)
  services/       # Data access & enquiry service abstractions (ready for Supabase)
  styles/         # Tailwind v4 theme variables & global CSS
  types/          # Shared TypeScript domain interfaces
  utils/          # INR price formatter & className helpers
public/
  assets/         # Replaceable local editorial photography & logo-mark.svg
docs/
  next-phase.md   # Phase 2 roadmap for Supabase, auth, orders & payments
```

---

## Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview
```

---

## Replacing Brand Details, Imagery & Demo Data

- **Brand & Indore Contact Info:** Edit `src/config/brand.ts`.
- **Editorial & Product Photography:** Drop replacement files in `public/assets/` and update `src/config/media.ts`.
- **Sample Products & Categories:** Update `src/data/products.ts` and `src/data/categories.ts` (all demo items carry `isDemoData: true`).
- **Environment Variables:** Copy `.env.example` to `.env.local` when integrating Phase 2 backend services. Never commit `.env.local` or secrets to GitHub.
