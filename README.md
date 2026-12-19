# CodeThadam — Official Company Website

**Tagline:** Building a Path Through Technology.

Official web platform for **CodeThadam**, an independent software development company building digital products, web applications, mobile apps, and custom software solutions.

## Tech Stack

- **Framework:** Next.js (App Router, JavaScript)
- **Styling:** Tailwind CSS v4 + official CodeThadam design tokens (`brand/design-tokens.css`)
- **Animations:** Framer Motion (with `prefers-reduced-motion` support)
- **Icons:** Lucide React

## Brand System & Documentation

All brand identity analysis, color tokens, and UI guidelines live in `brand/`:
- `brand/brand-analysis.md` — Logo geometry, pixel-extracted colors (`#C1592E` & `#1E2128`), and theme rationale
- `brand/color-palette.md` — Full semantic token reference & WCAG contrast verification
- `brand/design-tokens.css` — CSS custom properties
- `brand/color-preview.html` — Visual palette & component preview
- `brand/design-guidelines.md` — Typography, layout, accessibility, and motion rules

## Getting Started

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env.local` and set your values:
   ```bash
   cp .env.example .env.local
   ```
   - `NEXT_PUBLIC_SITE_URL`: Production canonical URL (e.g. `https://codethadam.com`)
   - `NEXT_PUBLIC_CONTACT_EMAIL`: Public enquiry email
   - `CONTACT_FORM_ENDPOINT`: Webhook or email delivery endpoint for `/api/contact`

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   npm start
   ```

## Contact Form Integration

The `/api/contact` route validates all fields server-side and forwards submissions to `CONTACT_FORM_ENDPOINT`. If `CONTACT_FORM_ENDPOINT` is not set, the form clearly notifies the user and provides a prefilled `mailto:` fallback rather than faking a successful submission.
