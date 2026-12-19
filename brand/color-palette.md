# CodeThadam — Color Palette Reference

Derived directly from the official CodeThadam logo (`#C1592E` and `#1E2128`). Designed for a **light-first primary theme** with high-contrast `#1E2128` dark accent bands.

## Core & Semantic Color Tokens

| Token | HEX | RGB | Contrast Reference | Purpose |
|---|---|---|---|---|
| **Primary** | `#C1592E` | `rgb(193, 89, 46)` | `4.43:1` on `#FFFFFF` | Brand identity, primary CTA fills, key highlights, active indicators |
| **Primary Hover** | `#A64821` | `rgb(166, 72, 33)` | `5.88:1` on `#FFFFFF` | Interactive hover states, small-text terracotta links (WCAG AA safe) |
| **Primary Soft** | `#FDF3EF` | `rgb(253, 243, 239)` | — | Subtle tinted badges, active nav pills, callout backgrounds |
| **Secondary** | `#1E2128` | `rgb(30, 33, 40)` | `16.11:1` on `#FFFFFF` | Secondary brand color, dark contrast bands, primary headings, dark buttons |
| **Secondary Hover** | `#2E333E` | `rgb(46, 51, 62)` | — | Hover state for dark buttons and dark-surface interactive elements |
| **Accent** | `#E07A4F` | `rgb(224, 122, 79)` | `5.42:1` on `#1E2128` | Highlights and links on `#1E2128` dark surfaces |
| **Background** | `#FAF9F7` | `rgb(250, 249, 247)` | — | Main page canvas (warm architectural off-white) |
| **Surface** | `#FFFFFF` | `rgb(255, 255, 255)` | — | Elevated cards, navbar, modals, form inputs |
| **Surface Muted** | `#F3F1ED` | `rgb(243, 241, 237)` | — | Subtle section alternation, code/tag pills, table headers |
| **Text Primary** | `#1E2128` | `rgb(30, 33, 40)` | `15.31:1` on `#FAF9F7` | Main headings, body copy, high-emphasis labels |
| **Text Secondary** | `#525866` | `rgb(82, 88, 102)` | `6.77:1` on `#FAF9F7` | Supporting copy, descriptions, captions, metadata |
| **Text Muted** | `#717784` | `rgb(113, 119, 132)` | `4.54:1` on `#FFFFFF` | Placeholders, subtle timestamps, footnotes |
| **Border** | `#E4E2DC` | `rgb(228, 226, 220)` | — | Card borders, section dividers, input outlines |
| **Border Strong** | `#CCC9C0` | `rgb(204, 201, 192)` | — | Hover borders, focused containers |
| **Success** | `#15803D` | `rgb(21, 128, 61)` | `5.13:1` on `#FFFFFF` | Success states, form confirmations, verified badges |
| **Warning** | `#B45309` | `rgb(180, 83, 9)` | `5.02:1` on `#FFFFFF` | Warnings, configuration notices |
| **Error** | `#B91C1C` | `rgb(185, 28, 28)` | `6.47:1` on `#FFFFFF` | Form validation errors, destructive alerts |

## Surface Pairing Rules
1. **Light Canvas (`#FAF9F7`) + White Cards (`#FFFFFF`)**: Default layout pairing with `1px solid #E4E2DC` borders for crisp separation without heavy drop shadows.
2. **Dark Engineering Bands (`#1E2128`)**: Used sparingly for high-contrast sections (e.g., Development Approach / CTA band). Pair with `#FFFFFF` headings, `#CBD0DA` body text, `#323743` borders, and `#E07A4F` accents.
3. **Logo Placement Rule**: Always place the unmodified CodeThadam SVG logo on `#FFFFFF`, `#FAF9F7`, or `#F3F1ED`. Never place it directly on `#1E2128` without a light container.
