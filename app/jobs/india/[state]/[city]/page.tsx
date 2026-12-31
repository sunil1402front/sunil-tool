import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { INDIA_STATES } from "@/lib/locations";
import { JobExplorer } from "@/components/job-explorer";
import { Skeleton } from "@/components/ui/skeleton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}): Promise<Metadata> {
  const { state, city } = await params;
  const stateObj = INDIA_STATES.find((s) => s.slug === state);
  const stateName =
    stateObj?.name ||
    state.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
  const cityName = city
    .replace(/-/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());

  return {
    title: `${cityName}, ${stateName} Developer Jobs — React, Next.js & Frontend`,
    description: `Find React.js, Next.js, TypeScript & Frontend Developer jobs and official company career portals in ${cityName}, ${stateName}, India.`,
    keywords: [
      `React Developer jobs ${cityName}`,
      `Next.js Developer ${cityName}`,
      `Frontend Developer ${cityName} ${stateName}`,
      `IT companies in ${cityName}`,
    ],
    openGraph: {
      title: `${cityName} Developer Jobs | DevJobs Finder`,
      description: `Official career pages and developer job openings in ${cityName}, ${stateName}.`,
      type: "website",
    },
  };
}

export default async function IndiaCityPage({
  params,
}: {
  params: Promise<{ state: string; city: string }>;
}) {
  const { state, city } = await params;
  const stateObj = INDIA_STATES.find((s) => s.slug === state);
  const stateName =
    stateObj?.name ||
    state.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());
  const cityName = city
    .replace(/-/g, " ")
    .replace(/\b\w/g, (m) => m.toUpperCase());

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Link
          href="/jobs/india"
          className="inline-flex items-center gap-1 font-medium text-orange-600 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          India
        </Link>
        <span>/</span>
        <Link
          href={`/jobs/india/${state}`}
          className="font-medium text-orange-600 hover:underline"
        >
          {stateName}
        </Link>
        <span>/</span>
        <span className="font-semibold text-slate-900 dark:text-white">
          {cityName}
        </span>
      </div>

      <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
        <JobExplorer
          title={`${cityName}, ${stateName} Developer Jobs`}
          subtitle={`Live developer roles in ${cityName}, ${stateName}.`}
          fixedCountry="India"
          fixedState={stateName}
          fixedCity={cityName}
          showLocationFilter={false}
        />
      </Suspense>
    </div>
  );
}
