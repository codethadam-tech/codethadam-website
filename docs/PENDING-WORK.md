# CodeThadam Website — Pending Work & Launch Tracker

Use this checklist to track remaining tasks, content updates, and post-deployment checks.

---

## 1. Work Now (Current Priority)

### Insights / Blog (`/insights`)
- [x] Day 1 Published (`2026-12-23`): `7 Signs Your Business Needs a Custom Software Solution` (`/insights/7-signs-your-business-needs-a-custom-software-solution`)
- [x] Day 3 Published (`2026-12-25`): `Custom Software vs Ready-Made Software: Which Is Better for Your Business?` (`/insights/custom-software-vs-ready-made-software-which-is-better`)
- [x] Day 5 Published (`2026-12-27`): `How Software Automation Helps Small Businesses Save Time` (`/insights/how-software-automation-helps-small-businesses-save-time`)
- [ ] Day 7 Draft: `What Makes a Business Website Effective in 2027?`
- [ ] Day 9 Draft: `From Idea to Product: Understanding the Software Development Process`

### Social Media Profiles & Contact Channels
- [x] Added LinkedIn, GitHub, Instagram, Facebook, X, and YouTube URLs to `src/lib/seo.js`, `Footer.js`, `contact/page.js`, and `Organization` JSON-LD `sameAs`
- [x] Added Call/WhatsApp (`+91 8098616038`), WhatsApp Business (`+91 7092616038`), and Telegram (`https://t.me/Codethadam`) to `src/lib/seo.js`, `Footer.js`, and `contact/page.js`

### Privacy Policy & Terms and Conditions
- [ ] Confirm effective / last-updated date for `src/app/privacy-policy/page.js` and `src/app/terms-and-conditions/page.js`
- [ ] Confirm governing jurisdiction / location (e.g., city, state, country)
- [ ] Confirm whether a registered business address should be listed

### Cookie Consent Banner (Decision Needed)
- [ ] Decide if targeting EU/UK visitors (GDPR/PECR) — if **yes**, add a lightweight Google Consent Mode v2 banner gating GA4 cookies until accepted; if **no**, keep current Privacy Policy disclosure + browser opt-out

---

## 2. Immediate Verification & Vercel Checks

- [x] **Vercel SMTP**: Confirmed live mail delivery to `codethadam@gmail.com`
- [x] **Live Routes**: Verified `https://codethadam.vercel.app/robots.txt` (`Disallow: /api/`) and `https://codethadam.vercel.app/sitemap.xml` (20 indexable URLs)
- [x] **Google Search Console**: Verified ownership and submitted `sitemap.xml`
- [x] **Google Rich Results Test**: Verified `Organisation — 1 valid item detected`
- [x] **PageSpeed Insights**: Desktop `96 Perf / 96 A11y / 100 Best Practices / 100 SEO`; Mobile `82 Perf / 96 A11y / 100 Best Practices / 100 SEO` (0 CLS, 0 ms TBT; LCP 5.0s due to render-blocking Google Fonts CSS + hero animation)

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
