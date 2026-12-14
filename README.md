# BizBein Innovations Pvt. Ltd. Website

Next.js 14 (App Router, JavaScript) full-stack website for **BizBein Innovations Pvt. Ltd.** (Zirakpur, Punjab) — covering IT Services, Industrial Training, Careers, Blog, Certificate Verification, and a Firebase-protected Admin Portal.

## Features
- **Pages**: Home, IT Services (`/services`, `/services/[slug]`), Training (`/training`, `/training/[slug]`), About & Awards (`/about`), Blog (`/blog`, `/blog/[slug]`), Careers (`/careers`), Contact (`/contact`), Verify Certificate (`/verify-certificate`), Privacy Policy, Terms, 404, and Admin Portal (`/admin`).
- **Backend APIs**:
  - `POST /api/contact` — saves enquiry to Firestore + sends Resend email notification
  - `GET/POST/DELETE /api/jobs` — public listing, admin-protected creation/deletion
  - `GET/POST /api/applications` — resume upload to Firebase Storage + Firestore + email notification
  - `GET /api/programs` — returns training programs and tracks
  - `GET/POST /api/training-enrollment` — student enrollment + email notification
  - `GET/POST /api/verify-certificate?id=` — certificate lookup & admin issuance
  - `GET /api/admin/overview` — admin-protected dashboard data
- **Security & SEO**: Firebase ID token & role verification, IP rate limiting, Google reCAPTCHA verification, `sitemap.xml`, `robots.txt`, dynamic Open Graph image, `next/image`, Framer Motion scroll-reveal (with `prefers-reduced-motion` support), Google Analytics, and WhatsApp click-to-chat.

## Local Setup
1. Copy `.env.example` to `.env.local` and fill in your Firebase, Resend, reCAPTCHA, and GA4 keys. (Without keys, the site still builds and runs using built-in fallback data in `lib/data.js`.)
2. Install & run:
   ```bash
   npm install
   npm run dev
   ```

## GitHub & Vercel Deployment
1. Push to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Complete BizBein full-stack website"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-repo>.git
   git push -u origin main
   ```
2. Import the GitHub repository in **Vercel**, add all environment variables from `.env.example` in **Project Settings → Environment Variables**, and attach your custom domain (`www.bizbein.com`) under **Settings → Domains**.
