# CodeThadam — Website Asset & Information Checklist

This checklist tracks real company assets and legal/operational confirmations needed before final production launch.

## 1. Portfolio Screenshots (`public/images/projects/`)
Currently, all 7 portfolio case studies use architectural wireframe placeholders (`ProjectPlaceholder`) because no actual product screenshots exist in the repository. Add verified screenshots at these paths and set `image: "/images/projects/<slug>.png"` in `src/data/projects.js`:

- [ ] `public/images/projects/hrms-attendance-management.png` — HRMS and Attendance Management (Client Solution — verify client permission before publishing)
- [ ] `public/images/projects/recruitment-job-portal.png` — Recruitment / Job Portal (Client Solution — verify client permission before publishing)
- [ ] `public/images/projects/events-management.png` — Events Management (Client Solution — verify client permission before publishing)
- [ ] `public/images/projects/crosscurrencyfx.png` — CrossCurrencyFX (Independent Build)
- [ ] `public/images/projects/task-management.png` — Task Management (Independent Build)
- [ ] `public/images/projects/automated-database-backup.png` — Automated Database Backup (Independent Build)
- [ ] `public/images/projects/finlab.png` — Finlab (Independent Build)

## 2. Verified Outcomes & Live Links
In `src/data/projects.js`, `results` and `liveUrl` are intentionally set to `null` until verified:
- [ ] Confirm any public `liveUrl` links for the 7 projects
- [ ] Confirm any verified, non-confidential outcome statements (`results`)

## 3. Company & Social Accounts
- [x] Official Email: `codethadam@gmail.com`
- [x] GitHub Organization: `https://github.com/codethadam-tech`
- [x] LinkedIn Company Page: `https://www.linkedin.com/company/codethadam/`
- [x] X (Twitter): `https://x.com/codethadam`
- [x] Instagram, Facebook, YouTube, Phone/WhatsApp (`+91 8098616038`), Business WhatsApp (`+91 7092616038`)

## 4. Legal & Production Environment
- [ ] Confirm `[Insert Confirmed Date]`, business address, and governing law in `src/app/privacy-policy/page.js` and `src/app/terms-and-conditions/page.js`
- [ ] Set `NEXT_PUBLIC_SITE_URL` in Vercel / hosting environment to the final production domain
- [ ] Set `SMTP_USER` and `SMTP_PASS` (Gmail App Password) in Vercel / `.env.local` for `/api/contact`
- [ ] Optional: Set `NEXT_PUBLIC_GSC_VERIFICATION` and `NEXT_PUBLIC_GA_ID`
