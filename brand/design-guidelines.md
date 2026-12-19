# CodeThadam — Website Design Guidelines

## 1. Visual Direction
CodeThadam's visual identity is **architectural, engineering-focused, and restrained**. Inspired by the geometric `< / >` pathway mark and its `#1E2128` + `#C1592E` palette, the website avoids generic SaaS templates, neon gradients, and decorative clutter. Every layout relies on crisp typography, generous whitespace, structured `1px` borders, and purposeful contrast.

---

## 2. Color Usage Rules
- **Canvas (`#FAF9F7`)**: Primary page background for a warm, editorial feel.
- **Cards & Elevated Surfaces (`#FFFFFF`)**: Paired with `1px solid #E4E2DC` borders; hover states subtly shift border to `#CCC9C0` and apply `--shadow-sm`.
- **Primary Brand (`#C1592E`)**: Reserved for primary CTAs, active navigation indicators, key metrics/indices, and brand highlights.
- **Accessible Link / Hover (`#A64821`)**: Used for inline text links and hover states on `#FFFFFF` / `#FAF9F7` to ensure `≥ 4.5:1` WCAG AA contrast.
- **Dark Engineering Bands (`#1E2128`)**: Used selectively (e.g., Development Approach and Footer) for visual rhythm, paired with `#FFFFFF` headings, `#CBD0DA` body text, and `#E07A4F` accents.
- **Logo Integrity**: Never place the unmodified SVG logo directly on dark `#1E2128` backgrounds. Always render it on `#FFFFFF` or `#FAF9F7`.

---

## 3. Typography Hierarchy
- **Display Font (`Plus Jakarta Sans`)**:
  - `H1`: `clamp(2.25rem, 4.5vw, 3.75rem)`, weight `700`, line-height `1.1`, tracking `-0.03em`.
  - `H2`: `clamp(1.75rem, 3vw, 2.5rem)`, weight `700`, line-height `1.18`, tracking `-0.025em`.
  - `H3`: `1.25rem`–`1.5rem`, weight `600`, line-height `1.3`.
- **Body Font (`Inter`)**:
  - Lead paragraph: `1.125rem` (`18px`), line-height `1.65`, color `#525866`.
  - Standard body: `1rem` (`16px`), line-height `1.65`, max-width `68ch` for readability.
- **Technical Mono (`JetBrains Mono`)**:
  - Section eyebrows, project categories, tech stack tags, and index numbers (`01`, `02`).

---

## 4. Button Styles
- **Primary Button**: `#C1592E` fill, `#FFFFFF` text (`600` weight), `8px` radius, `12px 24px` padding. Hover: `#A64821` with subtle `-1px` translateY.
- **Secondary Dark Button**: `#1E2128` fill, `#FFFFFF` text. Hover: `#2E333E`.
- **Outline Button**: Transparent fill, `1px solid #CCC9C0`, `#1E2128` text. Hover: border `#1E2128`, background `#F3F1ED`.
- **Focus Ring**: `2px solid #C1592E` with `2px` offset for keyboard navigation.

---

## 5. Card & Component Styles
- Clean `12px` (`0.75rem`) border-radius—avoid overly bubbly `24px+` corners.
- `1px solid #E4E2DC` hairline borders instead of heavy drop shadows.
- Generous internal padding (`24px`–`32px`).
- Clear content hierarchy: Mono category eyebrow → Title → Concise 2-line description → Stack tags or action link.

---

## 6. Navigation & Footer
- **Navbar**: Sticky top bar (`72px` height) on `#FFFFFF/95` with `backdrop-filter: blur(8px)` and `1px solid #E4E2DC` bottom border. Left: CodeThadam SVG logo. Center: 5–6 concise links (`Services`, `Work`, `Products`, `Insights`, `About`). Right: `Start a Project` primary CTA. Mobile: accessible slide-over drawer.
- **Footer**: Structured multi-column layout. If dark `#1E2128`, house the CodeThadam logo in a crisp `#FFFFFF` pill/badge or keep a clean `#FFFFFF` top brand strip above the dark footer columns.

---

## 7. Section Spacing & Responsive Rules
- **Container**: Max-width `1200px` (`75rem`), horizontal padding `1.25rem` (mobile) to `2rem` (desktop).
- **Section Vertical Padding**: `4rem` (mobile) to `6rem` (desktop).
- **Grid Breakpoints**: Mobile-first (`320px+`), `sm: 640px`, `md: 768px`, `lg: 1024px`, `xl: 1280px`.
- **Touch Targets**: Minimum `44px × 44px` on all mobile buttons, links, and menu triggers.

---

## 8. Animation Principles
- Powered by **Framer Motion** with `viewport={{ once: true, amount: 0.2 }}`.
- Subtle vertical reveals (`y: 16 -> 0`, `opacity: 0 -> 1`, `duration: 0.45s`, cubic-bezier `[0.22, 1, 0.36, 1]`).
- Respect `prefers-reduced-motion` via `<MotionConfig reducedMotion="user">` so animations disable gracefully for motion-sensitive users.

---

## 9. Image & Accessibility Guidelines
- Never use fake dashboard screenshots or generic stock photos of smiling office workers.
- For projects without verified screenshots, use clean architectural wireframe/blueprint placeholders clearly labeled for future screenshot replacement.
- Every `<img>` / `<Image>` must have descriptive `alt` text and explicit dimensions to prevent layout shift (`CLS = 0`).
- Maintain semantic HTML landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) and a single `<h1>` per page.
