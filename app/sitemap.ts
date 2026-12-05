import type { MetadataRoute } from "next";
import { INDIA_STATES } from "@/lib/locations";
import { COMPANY_DIRECTORY } from "@/lib/companies";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const staticRoutes = [
    "",
    "/jobs",
    "/jobs/india",
    "/jobs/international",
    "/jobs/remote",
    "/freelance",
    "/companies",
    "/saved",
    "/applications",
    "/alerts",
    "/profile",
    "/settings",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  const stateRoutes = INDIA_STATES.map((s) => ({
    url: `${baseUrl}/jobs/india/${s.slug}`,
    lastModified: new Date(),
  }));

  const companyRoutes = COMPANY_DIRECTORY.map((c) => ({
    url: `${baseUrl}/companies/${c.slug}`,
    lastModified: new Date(),
  }));

  return [...staticRoutes, ...stateRoutes, ...companyRoutes];
}
