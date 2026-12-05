# Cloudflare Deployment Guide

Reusable deployment documentation for React.js and Next.js projects using GitHub and Cloudflare. Updated: 5 December 2026.

## 1. Choose the correct hosting method

  ---------------------------------------------------------------------------------------------------------------------------------------
  Project                                                          Hosting                         Build                Output
  ---------------------------------------------------------------- ------------------------------- -------------------- -----------------
  React + Vite SPA                                                 Cloudflare Pages                `npm run build`      `dist`

  Static Next.js                                                   Cloudflare Pages                `npm run build`      `out`

  Next.js with SSR, API routes, authentication or server actions   Cloudflare Workers + OpenNext   `npm run cf:build`   `.open-next`
  ---------------------------------------------------------------------------------------------------------------------------------------

Do not use static export for applications requiring server-side API routes, such as sunil-tool. For static Next.js only, configure `output: "export"` and, if using next/image without an external loader, `images: { unoptimized: true }`. For React SPA routing, verify direct navigation to nested routes works; configure a Pages SPA fallback if needed.

## 2. Pre-deployment checklist

-   [ ] Project runs locally with `npm run dev`.
-   [ ] Production build succeeds with `npm run build`.
-   [ ] Node.js version is supported by Next.js and the adapter; use the same version locally and in Cloudflare builds.
-   [ ] Check adapter compatibility with the exact Next.js version before upgrading.
-   [ ] Dependencies and lockfile are synchronized; `npm ci` succeeds.
-   [ ] No secrets, local databases, or generated build folders are committed.
-   [ ] Environment variables and database requirements are documented.
-   [ ] Browser-only APIs (`window`, `document`, `localStorage`) are not accessed during server rendering; use effects or suitable client-only boundaries.
-   [ ] Test API routes, authentication, images, dynamic routes and refresh on nested URLs.

## 3. GitHub setup

Create an empty repository at https://github.com/new. Select private if the source should not be public. Open the existing project folder in VS Code.

``` bash
git init
git add .
git status
git commit -m "Initial project"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPOSITORY.git
git push -u origin main
```

If a Git remote already exists, inspect `git remote -v` before changing it. Do not blindly overwrite an existing remote. Alternatively, use GitHub's Upload files UI, preserving folder structure. Browser uploads have size and file-count limits; Git is preferable for larger projects.

### .gitignore

Merge these entries into the existing file:

``` gitignore
node_modules/
.next/
.open-next/
.wrangler/
dist/
out/
build/
.env
.env.*
!.env.example
.dev.vars
.dev.vars.*
!.dev.vars.example
.DS_Store
```

Do commit `package-lock.json`. Never commit real API keys. If a secret was previously committed, rotate it; adding .gitignore does not remove it from Git history.

## 4. Next.js Workers + OpenNext setup

Install compatible versions of the adapter and Wrangler. Do not blindly upgrade Next.js or use `--force` to bypass dependency errors.

``` bash
npm install @opennextjs/cloudflare
npm install -D wrangler
```

Check the official compatibility documentation before installing, and commit the resulting lockfile. Merge the following scripts into your existing package.json; keep all application dependencies.

``` json
{
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint",
    "cf:build": "opennextjs-cloudflare build",
    "cf:deploy": "opennextjs-cloudflare deploy",
    "preview": "opennextjs-cloudflare build && opennextjs-cloudflare preview",
    "deploy": "opennextjs-cloudflare build && opennextjs-cloudflare deploy",
    "cf-typegen": "wrangler types --env-interface CloudflareEnv cloudflare-env.d.ts"
  }
}
```

This is a scripts fragment, not a complete package.json. Preserve existing scripts and dependencies.

### next.config.ts --- working baseline from sunil-tool

``` ts
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
```

The Turbopack rule is specific to the existing project's Tailwind setup. Do not add it to unrelated projects. For a new project, start with a minimal NextConfig and add only required options. `cacheComponents` is version-dependent; omit it if your Next.js version does not support it. Avoid enabling experimental caching features until the adapter supports them.

### open-next.config.ts

``` ts
import { defineCloudflareConfig } from "@opennextjs/cloudflare";

export default defineCloudflareConfig();
```

### wrangler.jsonc

``` jsonc
{
  "name": "YOUR-WORKER-NAME",
  "main": ".open-next/worker.js",
  "compatibility_date": "2026-12-01",
  "compatibility_flags": ["nodejs_compat"],
  "assets": {
    "directory": ".open-next/assets",
    "binding": "ASSETS"
  },
  "services": [
    {
      "binding": "WORKER_SELF_REFERENCE",
      "service": "YOUR-WORKER-NAME"
    }
  ],
  "observability": {
    "enabled": true
  }
}
```

Replace both worker-name placeholders with the exact Cloudflare Worker name. The date shown is the working example from this deployment, not a mandatory date for every project. Use a supported compatibility date and consult the adapter's current configuration requirements. Additional bindings (cache, database, images, etc.) depend on the application and adapter version.

### Project structure

``` text
my-project/
  app/
  components/
  lib/
  public/
  package.json
  package-lock.json
  next.config.ts
  open-next.config.ts
  wrangler.jsonc
  .gitignore
```

### Local verification

``` bash
npm install
npm ci
npm run preview
```

Test the preview URL printed by Wrangler. A normal Next.js dev server does not reproduce all Workers runtime limitations.

## 5. Deploy from Cloudflare dashboard (no local deployment command required)

1.  Open https://dash.cloudflare.com/.
2.  Navigate to Workers & Pages / Compute.
3.  Create application and import a Git repository.
4.  Authorize GitHub and select the repository.
5.  Set the Worker name to match wrangler.jsonc.
6.  Configure production branch `main` and root directory `/` (or the actual application directory for a monorepo).
7.  Set build command `npm run cf:build` and deploy command `npm run cf:deploy`.
8.  Save and deploy. Open the generated `workers.dev` URL.

`npx wrangler deploy` can also be valid when the OpenNext build and configuration are already correct. Do not mix incompatible build outputs and deployment commands.

### Dashboard-only workaround for outdated package-lock.json

Preferred fix: run npm install, commit the updated lockfile, and use the normal automatic dependency installation.

If you cannot update the lockfile immediately, the workaround used during sunil-tool deployment was:

-   Settings \> Builds \> Variables and secrets (build-time section, not runtime).
-   Add Text variable `SKIP_DEPENDENCY_INSTALL` with value `true`.
-   Build command: `npm install && npx opennextjs-cloudflare build`
-   Deploy command: `npx opennextjs-cloudflare deploy`
-   Root directory: `/`; production branch: `main`.

This does not permanently fix the repository lockfile. It can make builds less reproducible. Verify that your build environment supports this variable. Return to normal installation after synchronizing the lockfile.

## 6. Environment variables and databases

-   Runtime secrets: Worker \> Settings \> Variables and Secrets. Add server-side API keys and database connection settings here.
-   Build-time variables: Settings \> Builds \> Variables and secrets. Add variables required during compilation here.
-   `NEXT_PUBLIC_*` values are public and generally embedded at build time; never put private keys in them. Rebuild after changing them.
-   Keep an `.env.example` with names and dummy values only.
-   For local Wrangler preview, use supported local secret configuration such as `.dev.vars` and keep it out of Git.
-   A local SQLite file is not a persistent production database on Workers. Use a supported external database or D1 with a compatible driver/adapter. Prisma requires a compatible setup; do not assume the presence of a prisma folder means it is used.
-   Configure authentication callback URLs, CORS and external API permissions for the production domain.
-   Avoid relying on local disk writes or long-lived in-memory state for persistence.

## 7. Redeployment and updates

``` bash
git add .
git commit -m "Update application"
git push
```

With GitHub automatic builds enabled, commits trigger a new build. In the dashboard, check Deployments or Builds and use Retry build if available. If needed, trigger a fresh commit. A retry of an older build may use an older commit; verify the commit SHA and Worker version. Clear build cache only when diagnosing stale artifacts. For a broken release, use a previous known-good deployment where rollback is supported.

## 8. Troubleshooting

  -----------------------------------------------------------------------------------------------------------------------------------------
  Error                                What to check
  ------------------------------------ ----------------------------------------------------------------------------------------------------
  npm ci / lockfile mismatch           Run npm install, commit package.json and package-lock.json together; verify npm ci.

  WORKER_SELF_REFERENCE not found      Match wrangler name and service reference to the deployed Worker.

  Worker threw exception / 1101        Inspect latest exception logs; check runtime compatibility, imports and bindings.

  Internal Server Error / 500          Inspect application exception, SSR code, caching, environment variables and database connectivity.

  Module not found                     Check dependency installation, path aliases, filename case and committed files.

  window/localStorage is not defined   Move browser-only access out of server rendering.

  API routes fail                      Verify runtime secrets, external API responses and route implementation.

  Static assets or CSS missing         Check build output, asset binding and Tailwind setup.

  Resource limits                      Check CPU, requests, bundle size and current plan quotas before upgrading.
  -----------------------------------------------------------------------------------------------------------------------------------------

### How to inspect logs

Worker \> Observability \> Logs or Live logs. Enable observability if needed. Refresh the website, select the newest request, and inspect related exception messages using request ID or Ray ID. A GET request with status 500 or a minified stack trace alone does not establish the cause. Record the deployed version and exact error message. Redact IP addresses, credentials and sensitive request headers before sharing logs.

## 9. Actual successful deployment: sunil-tool

-   GitHub: https://github.com/sunil1402front/sunil-tool
-   Live URL: https://sunil-tool.sunilsuthar20122.workers.dev/
-   Next.js version supplied by user: 16.5.0; React: 19.3.1.
-   Worker name: sunil-tool; compatibility date: 2026-12-01; flag: nodejs_compat.
-   Initial deployment error involved WORKER_SELF_REFERENCE referencing sunil instead of sunil-tool.
-   A later build failed with a dependency lockfile mismatch. The dashboard-only installation workaround was used.
-   Deployment succeeded but the home page returned HTTP 500. An intermediate deployment also showed error 1101.
-   Final change: set cacheComponents to false, remove partialPrefetching and experimental.agentFeedback, preserve the existing Tailwind Turbopack configuration.
-   User confirmed the site deployed successfully after this change. The precise underlying exception was never established; the result does not prove which individual setting caused the failure.
-   Exact installed OpenNext and Wrangler versions were not provided. Check the actual lockfile before reproducing or upgrading this setup.

## 10. Free hosting and production checklist

Cloudflare offers free hosting tiers for Pages and Workers, subject to current request, CPU, build, bundle and other limits. Databases and external APIs have separate quotas. Custom domain connection may be included, but domain registration is not necessarily free. Check current pricing rather than assuming unlimited usage.

-   [ ] Home page loads without 500 or 1101.
-   [ ] All routes and API endpoints work.
-   [ ] Login, database operations and external APIs work if applicable.
-   [ ] Mobile layout and static assets load.
-   [ ] No secrets are exposed in GitHub or browser code.
-   [ ] Production logs and resource usage are monitored.
-   [ ] A known-good deployment and lockfile are retained.

## 11. Prompt for future AI-assisted projects

> Prepare this existing React.js or Next.js project for free Cloudflare deployment. Inspect package.json, lockfile, framework configuration, API routes, server actions, database usage and environment variable names. Choose Pages for static apps or Workers + OpenNext for server-rendered Next.js. Verify exact dependency compatibility. Preserve existing functionality and styling. Add only required configuration files and scripts. Keep secrets out of Git. Test production build and Workers preview. Provide exact GitHub and Cloudflare dashboard settings, required bindings, and troubleshooting steps. Do not enable experimental features without checking adapter support. Do not claim deployment success unless verified.

## 12. Official references

-   Next.js on Workers: https://developers.cloudflare.com/workers/framework-guides/web-apps/nextjs/
-   OpenNext Cloudflare: https://opennext.js.org/cloudflare
-   Workers Builds: https://developers.cloudflare.com/workers/ci-cd/builds/
-   Workers limits: https://developers.cloudflare.com/workers/platform/limits/
-   Pages: https://developers.cloudflare.com/pages/
-   Workers pricing: https://developers.cloudflare.com/workers/platform/pricing/

These are reference links; current documentation, exact package compatibility and plan limits were not independently verified when preparing this guide.
