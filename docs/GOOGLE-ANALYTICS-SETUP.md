# Google Analytics 4 (GA4) Setup & Testing Guide

This document explains how Google Analytics 4 is integrated into the CodeThadam Next.js App Router website, how to configure it in Vercel, and how to verify events.

---

## 1. What Was Implemented

- **Analytics Helper (`src/lib/analytics.js`)**: Exposes `GA_MEASUREMENT_ID`, `trackEvent(eventName, params)`, and `trackPageView(url)` using `NEXT_PUBLIC_GA_MEASUREMENT_ID`.
- **Tracker Component (`src/components/analytics/GoogleAnalytics.js`)**:
  - Loads `https://www.googletagmanager.com/gtag/js?id=${NEXT_PUBLIC_GA_MEASUREMENT_ID}` once in `src/app/layout.js` via `next/script` (`strategy="afterInteractive"`).
  - Configures `gtag('config', ..., { send_page_view: false })` to prevent duplicate initial page-view hits.
  - Tracks `page_view` on initial load and every App Router client-side navigation (`usePathname` + `useSearchParams` inside `<Suspense>`), deduplicating identical URLs.
  - Tracks `contact_click` via delegated click handling on `mailto:` links and `/contact` CTAs (`contact_channel`, `source_path`).
  - Tracks `outbound_click` via delegated click handling on external links (`link_domain`, `link_path`, `source_path`).
- **Lead Tracking (`src/components/contact/ContactForm.js`)**:
  - Fires `generate_lead` (`{ project_type }`) **only** when `/api/contact` returns `res.ok && data.ok`.
  - Validation errors, unconfigured `503` responses, and server errors never trigger `generate_lead`.
  - **No PII** (names, email addresses, phone numbers, company names, or message contents) is sent in any GA4 event.
- **Privacy Policy (`src/app/privacy-policy/page.js`)**: Updated Section 3 to disclose GA4 usage and browser/add-on opt-out options. *(Note: No cookie-consent banner is currently implemented; if targeting regions requiring prior consent such as the EEA/UK, gate `gtag('config', ...)` behind a consent state before enabling production tracking there.)*

---

## 2. Required Environment Variable

| Variable | Local (`.env.local`) | Purpose |
|---|---|---|
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | `G-SF78YG0712` | GA4 Measurement ID loaded by `GoogleAnalytics.js` |

---

## 3. Configuring in Vercel

1. Open your project in the **Vercel Dashboard**.
2. Go to **Settings → Environment Variables**.
3. Add:
   - **Key**: `NEXT_PUBLIC_GA_MEASUREMENT_ID`
   - **Value**: `G-SF78YG0712`
   - **Environments**: Select **Production** (and optionally **Preview** / **Development** if you want test traffic tracked; keep Preview unchecked if you only want live production metrics).
4. Redeploy the project so the Next.js build bakes in `NEXT_PUBLIC_GA_MEASUREMENT_ID`.

---

## 4. Testing in GA4 Realtime & DebugView

1. **Verify script tag**: Open the site in Chrome/Brave DevTools → **Network** tab, filter by `gtag/js` or `collect`, and confirm `gtag/js?id=G-SF78YG0712` loads once with HTTP 200.
2. **Test `page_view`**: Navigate from `/` → `/services` → `/work` → `/contact`. In GA4 **Reports → Realtime** (or **Admin → DebugView** with the Google Analytics Debugger extension enabled), confirm one `page_view` fires per route change without duplicates.
3. **Test `contact_click`**: Click **Start a Project** or the email link in the footer/contact page and confirm `contact_click` appears.
4. **Test `outbound_click`**: Click the GitHub link in the footer/contact page and confirm `outbound_click` appears.
5. **Test `generate_lead`**:
   - Submit an invalid or unconfigured (`503`) form: confirm `generate_lead` does **not** fire.
   - Submit a valid form with SMTP configured (`200 OK`): confirm `generate_lead` fires **once**.

---

## 5. Updating the Website URL for a Custom Domain

When CodeThadam connects its final domain (e.g., `https://codethadam.com`):

1. Attach the custom domain in **Vercel → Settings → Domains**.
2. Update `NEXT_PUBLIC_SITE_URL` in **Vercel → Settings → Environment Variables** from `https://codethadam.vercel.app` to `https://codethadam.com`.
3. Update the **Website URL** in your **GA4 Admin → Data Streams → Web Stream (`16591068874`)** from `https://codethadam.vercel.app` to `https://codethadam.com`.
4. Redeploy so canonical URLs, `sitemap.xml`, `robots.txt`, and GA4 stream URLs match.
