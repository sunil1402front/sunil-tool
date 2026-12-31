import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

  const staticRoutes = [
    "",
    "/freelance",
    "/jobs",
    "/jobs/remote",
    "/jobs/onsite",
    "/jobs/category/react",
    "/jobs/category/frontend",
    "/jobs/category/nextjs",
    "/jobs/category/web",
    "/php-laravel",
    "/saved",
    "/applications",
    "/recent",
    "/settings",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
  }));

  return staticRoutes;
}
