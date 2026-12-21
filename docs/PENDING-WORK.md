# CodeThadam Website — Pending Work & Launch Tracker

Use this checklist to track remaining tasks, content updates, and post-deployment checks.

---

## 1. Work Now (Current Priority)

### Insights / Blog (`/insights`)
- [ ] Decide initial 2–3 technical article topics and author attribution (e.g., `CodeThadam Engineering`)
- [ ] Add verified articles with real publication dates to `src/data/insights.js`
- [ ] Confirm `/insights` automatically removes `noindex` and `/sitemap.xml` includes `/insights` + `/insights/<slug>`

### Social Media Profiles
- [ ] Provide official LinkedIn company page URL (`NEXT_PUBLIC_LINKEDIN_URL`)
- [ ] Provide official X (Twitter) handle URL (`NEXT_PUBLIC_X_URL`)
- [ ] Confirm if any other social profiles (e.g., Instagram, Facebook) should be added to `src/lib/seo.js`, `Footer.js`, `contact/page.js`, and `Organization` JSON-LD `sameAs`
- [ ] Set social URL environment variables in Vercel

### Privacy Policy & Terms and Conditions
- [ ] Confirm effective / last-updated date for `src/app/privacy-policy/page.js` and `src/app/terms-and-conditions/page.js`
- [ ] Confirm governing jurisdiction / location (e.g., city, state, country)
- [ ] Confirm whether a registered business address should be listed

### Cookie Consent Banner (Decision Needed)
- [ ] Decide if targeting EU/UK visitors (GDPR/PECR) — if **yes**, add a lightweight Google Consent Mode v2 banner gating GA4 cookies until accepted; if **no**, keep current Privacy Policy disclosure + browser opt-out

---

## 2. Immediate Verification & Vercel Checks

- [ ] **Vercel SMTP**: Confirm `SMTP_USER` and `SMTP_PASS` (Gmail App Password) are set in Vercel Environment Variables; submit 1 test enquiry to verify delivery to `codethadam@gmail.com` and `generate_lead` in GA4 Realtime
- [ ] **Live Routes**: Verify `https://codethadam.vercel.app/robots.txt` (`Disallow: /api/`) and `https://codethadam.vercel.app/sitemap.xml` (20 indexable URLs)
- [ ] **Google Search Console**: Re-submit `sitemap.xml` and inspect `/`, `/services/web-development`, and `/work/hrms-attendance-management`
- [ ] **Google Rich Results Test**: Verify `Organization`, `WebSite`, `Service`, and `BreadcrumbList` JSON-LD
- [ ] **PageSpeed Insights & Mobile Check**: Measure Core Web Vitals (LCP, INP, CLS) and check `360px`, `390px`, `768px`, `1024px`, `1440px` viewports

---

## 3. Work After Some Time

### Portfolio Screenshots (`public/images/projects/`)
Replace architectural placeholders with verified screenshots and set `image` in `src/data/projects.js`:
- [ ] `public/images/projects/hrms-attendance-management.png` *(confirm client permission)*
- [ ] `public/images/projects/recruitment-job-portal.png` *(confirm client permission)*
- [ ] `public/images/projects/events-management.png` *(confirm client permission)*
- [ ] `public/images/projects/crosscurrencyfx.png`
- [ ] `public/images/projects/task-management.png`
- [ ] `public/images/projects/automated-database-backup.png`
- [ ] `public/images/projects/finlab.png`

### Verified Case-Study Outcomes & Live URLs
- [ ] Confirm any public `liveUrl` links for the 7 projects in `src/data/projects.js`
- [ ] Confirm any verified, non-confidential outcome statements (`results`)

### Products (`/products`)
- [ ] Add verified CodeThadam-owned SaaS/software products to `src/data/products.js` when ready to launch
- [ ] Confirm `/products` automatically removes `noindex` and appears in `/sitemap.xml`

---

## 4. Later (Custom Domain Migration)

- [ ] Purchase and connect `codethadam.com` in **Vercel → Settings → Domains**
- [ ] Update `NEXT_PUBLIC_SITE_URL=https://codethadam.com` in Vercel Environment Variables and redeploy
- [ ] Update Web Stream URL in **Google Analytics (`G-SF78YG0712`)** from `https://codethadam.vercel.app` to `https://codethadam.com`
- [ ] Verify new domain property in **Google Search Console** and submit `https://codethadam.com/sitemap.xml`

---

## 5. Completed Baseline

- [x] Brand analysis, color palette (`#C1592E` & `#1E2128`), design tokens, and guidelines (`brand/`)
- [x] Homepage, About, Services (overview + 6 detail pages), Work (overview + 7 case studies), Contact + Nodemailer SMTP API, Legal pages, and Branded 404
- [x] Favicon (`public/icons/codethadam-icon.svg`) and `1200×630` Open Graph cover (`public/images/og-cover.png`)
- [x] Technical SEO (`robots.txt`, dynamic `sitemap.xml`, `noindex` on empty placeholder pages, `Organization` + `WebSite` + `Service` + `BreadcrumbList` + `Article` JSON-LD)
- [x] Google Analytics 4 (`G-SF78YG0712` via `NEXT_PUBLIC_GA_MEASUREMENT_ID`)
- [x] Google Search Console verification (`NEXT_PUBLIC_GSC_VERIFICATION`)
