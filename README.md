# Global Developer Jobs & Freelance Finder

An India-first, globally accessible **Developer Jobs & Freelance Finder** built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **TanStack Query**, **React Hook Form + Zod**, and **Prisma**.

## Features

- **Live Job Aggregation (Zero Fake Listings)**:
  - **Remotive API** (free, no key)
  - **Arbeitnow API** (free, no key)
  - **Jobicy API** (free, no key)
  - **Remote OK API** (free, no key)
  - **Direct Company ATS Boards** (Greenhouse & Lever public JSON endpoints for CRED, Meesho, Stripe, GitLab, Figma, Datadog, Cloudflare)
  - **Optional Keyed APIs**: Adzuna (India `in` & US), The Muse, USAJOBS
- **India-First State & City Explorer**:
  - Prioritizes **Gujarat** (Ahmedabad, Gandhinagar, Surat, Vadodara, Rajkot, Anand, Bhavnagar), Maharashtra, Karnataka, Telangana, Tamil Nadu, UP, Haryana, Delhi, Kerala, and supports all 36 Indian States & Union Territories (`/jobs/india/[state]/[city]`).
- **International & Remote Clarity**:
  - Country-wise filtering + clear distinction between `Worldwide`, `Country-specific`, `Timezone-specific`, and `Location-restricted` remote jobs.
- **Freelance Project Finder**:
  - Live active projects from **Freelancer.com** public API + pre-filled verified external search links for Upwork, PeoplePerHour, Guru, Contra, Fiverr, Toptal, and Wellfound.
- **Company Career Directory**:
  - 40+ Indian IT giants, Gujarat IT hubs (Simform, Radixweb, Bacancy, TatvaSoft, eInfochips, OpenXcell, Cygnet.One, ZealousWeb), and global product companies.
- **Smart Job Matching, Saved Jobs, Application Tracker & Alerts**:
  - Deterministic match scoring (`% Match`) based on skills, experience, location, and salary.
  - Persistent Saved Jobs, Application Tracker (`Interested`, `Saved`, `Applied`, `Interview`, `Rejected`, `Selected` + notes), and deduplicated In-App Job Alerts.

## Running Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Deploying on Vercel

1. Push this repository to GitHub.
2. Import the project in Vercel.
3. (Optional) Add `ADZUNA_APP_ID`, `ADZUNA_APP_KEY`, `DATABASE_URL`, etc. in Vercel Environment Variables.
4. Deploy — all public API routes work out of the box.
