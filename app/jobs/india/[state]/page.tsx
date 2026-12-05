import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, MapPin } from "lucide-react";
import { INDIA_STATES } from "@/lib/locations";
import { slugify } from "@/lib/utils";
import { GujaratPriorityHub } from "@/components/gujarat-priority-hub";
import { JobExplorer } from "@/components/job-explorer";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ state: string }>;
}): Promise<Metadata> {
  const { state } = await params;
  const stateObj = INDIA_STATES.find((s) => s.slug === state);
  const stateName =
    stateObj?.name ||
    state.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());

  return {
    title: `${stateName} Developer Jobs — React.js, Next.js & Frontend | DevJobs Finder`,
    description: `Explore live React.js, Next.js, Frontend, TypeScript & Software Developer jobs and official company career portals in ${stateName}, India.`,
    keywords: [
      `React Developer jobs ${stateName}`,
      `Next.js Developer jobs ${stateName}`,
      `Frontend Developer ${stateName}`,
      `IT company careers ${stateName}`,
    ],
    openGraph: {
      title: `${stateName} Developer Jobs | DevJobs Finder`,
      description: `Official company career pages and live developer openings in ${stateName}.`,
      type: "website",
    },
  };
}

export default async function IndiaStatePage({
  params,
}: {
  params: Promise<{ state: string }>;
}) {
  const { state } = await params;
  const stateObj = INDIA_STATES.find((s) => s.slug === state);
  const stateName =
    stateObj?.name ||
    state.replace(/-/g, " ").replace(/\b\w/g, (m) => m.toUpperCase());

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
        <span className="font-semibold text-slate-900 dark:text-white">
          {stateName}
        </span>
      </div>

      {state === "gujarat" && <GujaratPriorityHub />}

      {stateObj && (
        <Card className="p-4">
          <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
            Cities in {stateName}
          </div>
          <div className="flex flex-wrap gap-2">
            {stateObj.cities.map((city) => (
              <Link
                key={city}
                href={`/jobs/india/${stateObj.slug}/${slugify(city)}`}
                className="inline-flex items-center gap-1 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-700 hover:bg-[#FFF7ED] hover:text-orange-800 dark:bg-slate-800 dark:text-slate-300"
              >
                <MapPin className="h-3 w-3" />
                {city}
              </Link>
            ))}
          </div>
        </Card>
      )}

      <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
        <JobExplorer
          title={`${stateName} Developer Jobs`}
          subtitle={`Live Frontend, React, Next.js & Full-Stack opportunities in ${stateName}, India.`}
          fixedCountry="India"
          fixedState={stateName}
          showCountryFilter={false}
          showIndiaLocationFilters
        />
      </Suspense>
    </div>
  );
}
