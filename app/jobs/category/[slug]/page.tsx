import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { DeveloperCategory } from "@/types/job";
import { JobExplorer } from "@/components/job-explorer";
import { Skeleton } from "@/components/ui/skeleton";

const CATEGORY_META: Record<
  string,
  { category: DeveloperCategory; title: string; subtitle: string }
> = {
  react: {
    category: "react",
    title: "React Developer Jobs",
    subtitle:
      "Verified React.js opportunities across direct company career pages, remote boards, and Gujarat hubs.",
  },
  frontend: {
    category: "frontend",
    title: "Frontend Developer Jobs",
    subtitle:
      "UI, React, TypeScript, Tailwind CSS & modern Frontend Engineering opportunities.",
  },
  nextjs: {
    category: "nextjs",
    title: "Next.js Developer Jobs",
    subtitle:
      "Full-stack & frontend Next.js (App Router, SSR, React) openings from companies and startups.",
  },
  web: {
    category: "web",
    title: "Web Developer Jobs",
    subtitle:
      "Business web applications, e-commerce, full-stack, and modern web development roles.",
  },
  fullstack: {
    category: "fullstack",
    title: "Full Stack Developer Jobs",
    subtitle:
      "End-to-end React, Next.js, Node.js, PHP & Laravel full stack developer opportunities.",
  },
};

export default async function CategoryJobsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const meta = CATEGORY_META[slug.toLowerCase()];
  if (!meta) {
    notFound();
  }

  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      <JobExplorer
        title={meta.title}
        subtitle={meta.subtitle}
        fixedCategory={meta.category}
      />
    </Suspense>
  );
}
