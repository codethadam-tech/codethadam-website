# CodeThadam — Brand & Logo Analysis

## 1. Logo Overview & Source Files
- **Original SVG**: `codethadam-logo_svg.svg` (`1534 × 240`, `viewBox="0 0 1534 240"`, transparent background)
- **Original PNG**: `media_1797688285924_1e43b77d.png` (`1534 × 240`, RGBA with transparent background)
- **Preservation**: The original SVG is preserved unmodified at `public/logos/codethadam-logo.svg`. It must never be distorted, recolored, or recreated.

---

## 2. Extracted Colors (Verified from SVG & PNG Pixels)

| Role in Logo | Color Name | HEX | RGB | Usage in Mark |
|---|---|---|---|---|
| **Primary Brand Accent** | Burnt Terracotta | `#C1592E` | `rgb(193, 89, 46)` | Broken diagonal pathway slash (`/`) in emblem; `THADAM` wordmark |
| **Primary Brand Dark / Ink** | Obsidian Slate | `#1E2128` | `rgb(30, 33, 40)` | Left & right geometric brackets (`< >`) in emblem; `CODE` wordmark |

### Gradient Analysis
- **Gradients Present**: None. The logo is a crisp, flat, two-tone geometric vector mark.
- **Implication for UI**: Avoid loud multi-stop rainbow or generic blue-purple gradients. Where subtle depth is needed, use restrained tonal shifts derived from `#1E2128` (e.g., `#1E2128` → `#2B303A`) or `#C1592E` (e.g., `#C1592E` → `#A64821`), or ultra-subtle warm surface tints (`#FAF9F7` → `#F3F1ED`).

---

## 3. Symbol Geometry & Visual Characteristics
- **Emblem (`252 × 240`)**: A stylized `< / >` code-tag symbol.
  - The outer `<` and `>` chevrons are solid, faceted polygons in `#1E2128`, conveying engineering rigor, structure, and precision.
  - The central `/` is intentionally split into two offset diagonal parallelograms in `#C1592E`, leaving an open negative-space corridor through the center. This visually represents **"Thadam"** (Tamil for *path, trail, or footprint*)—directly reinforcing the tagline: *"Building a Path Through Technology."*
- **Wordmark (`CODETHADAM`)**:
  - Custom monolinear geometric sans-serif (`stroke-width="7"` on a `120px` cap height, ~1:17 stroke-to-height ratio).
  - `CODE` (`#1E2128`) features an open, three-bar `E` without a vertical spine; `THADAM` (`#C1592E`) features crossbar-less `A`s echoing the upward chevron geometry.
  - Wide, architectural letter-spacing with clean 90° and 45°/60° angles.

---

## 4. Background Compatibility & Theme Recommendation

| Background | HEX | `#1E2128` Contrast | `#C1592E` Contrast | Logo Legibility |
|---|---|---|---|---|
| **Pure White** | `#FFFFFF` | `16.11:1` (AAA) | `4.43:1` (AA Large) | **Excellent** — crisp, balanced two-tone separation |
| **Warm Off-White (Canvas)** | `#FAF9F7` | `15.31:1` (AAA) | `4.21:1` (AA Large) | **Excellent** — warm, editorial engineering feel |
| **Soft Stone Surface** | `#F3F1ED` | `14.12:1` (AAA) | `3.90:1` (AA Large) | **Very Good** — suitable for subtle cards/headers |
| **Obsidian Slate (Dark)** | `#1E2128` | `1.00:1` (Invisible) | `3.63:1` | **Unsuitable** — `CODE` and `< >` brackets disappear |

### Recommended Website Theme
- **Primary Theme**: **Light-First Architectural Theme** (`#FAF9F7` page canvas, `#FFFFFF` elevated cards, `#1E2128` primary ink, `#C1592E` terracotta brand accent).
- **Dark Surface Sections**: Use `#1E2128` selectively for high-impact contrast bands (such as the Engineering Approach band or Footer) with `#FFFFFF` text and `#E07A4F` warm terracotta accents (`5.42:1` contrast on `#1E2128`). Never place the unmodified `#1E2128` logo directly on a dark surface; if displayed in a dark footer, house it inside a clean `#FFFFFF` badge/container or keep the footer top bar light.

---

## 5. Typography Recommendations
To complement the monolinear geometric wordmark without competing with it:
- **Display / Headings**: **Plus Jakarta Sans** or **Space Grotesk** (`600`–`700` weight, tight tracking `-0.025em`) — geometric clarity that pairs naturally with the `< / >` emblem.
- **Body / UI**: **Inter** (`400`–`500` weight, generous line-height `1.65`) — neutral, highly legible for technical case studies, service pages, and long-form insights.
- **Code / Technical Labels / Eyebrows**: **JetBrains Mono** (`400`–`500` weight) — reinforces software engineering credibility for stack tags, section indices, and metadata.

---

## 6. Contrast & Accessibility Notes
- `#1E2128` on `#FFFFFF` (`16.11:1`) and `#FAF9F7` (`15.31:1`) exceeds WCAG AAA for all text sizes.
- `#C1592E` on `#FFFFFF` is `4.43:1`—safe for large headings, icons, borders, and bold button fills (`16px+` semibold/bold), while **`#A64821`** (`5.88:1` on `#FFFFFF`) should be used for small inline text links and interactive hover states to guarantee WCAG AA (`≥ 4.5:1`).
- Secondary body text `#525866` on `#FFFFFF` (`7.13:1`) and `#FAF9F7` (`6.77:1`) comfortably passes WCAG AA/AAA.
