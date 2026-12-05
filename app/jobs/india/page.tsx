import React, { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, ExternalLink, MapPin } from "lucide-react";

export const metadata: Metadata = {
  title: "India Developer Jobs — Gujarat, Ahmedabad, Surat, Bangalore | DevJobs Finder",
  description:
    "Find React.js, Next.js, Frontend, TypeScript & Full-Stack Developer jobs across Gujarat (Ahmedabad, Gandhinagar, GIFT City, Surat, Vadodara, Rajkot) and all Indian states.",
  keywords: [
    "React.js Developer jobs Gujarat",
    "Next.js Developer jobs Ahmedabad",
    "Frontend Developer jobs Surat",
    "JavaScript Developer India",
    "Gujarat IT company careers",
  ],
  openGraph: {
    title: "India & Gujarat Developer Jobs | DevJobs Finder",
    description:
      "State-wise & city-wise React, Next.js, and Frontend developer hiring across India with official company career links.",
    type: "website",
  },
};
import { INDIA_STATES } from "@/lib/locations";
import { INDIAN_JOB_PORTALS } from "@/lib/job-sources/india/portals";
import { slugify } from "@/lib/utils";
import { JobExplorer } from "@/components/job-explorer";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export default function IndiaJobsPage() {
  const priorityStates = INDIA_STATES.filter((s) => s.priority);
  const otherStates = INDIA_STATES.filter((s) => !s.priority);

  return (
    <div className="space-y-6">
      {/* India State & City Explorer */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              India State &amp; City Job Explorer
            </h2>
            <p className="text-xs text-slate-500">
              India → State → City → Available Jobs (Prioritizing Gujarat &amp; major Indian IT hubs)
            </p>
          </div>
          <Badge variant="default">All {INDIA_STATES.length} States &amp; UTs</Badge>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {priorityStates.map((st) => (
            <div
              key={st.slug}
              className="rounded-xl border border-slate-200 p-3.5 dark:border-slate-800"
            >
              <Link
                href={`/jobs/india/${st.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-orange-600 hover:underline dark:text-amber-400"
              >
                <MapPin className="h-3.5 w-3.5" />
                {st.name}
                {st.slug === "gujarat" && (
                  <Badge variant="success" className="ml-1">
                    Priority
                  </Badge>
                )}
              </Link>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {st.cities.map((city) => (
                  <Link
                    key={city}
                    href={`/jobs/india/${st.slug}/${slugify(city)}`}
                    className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 hover:bg-[#FFF7ED] hover:text-orange-800 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-orange-950/50"
                  >
                    {city}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>

        <details className="pt-1">
          <summary className="cursor-pointer text-xs font-semibold text-orange-600 hover:underline dark:text-amber-400">
            Show all remaining Indian States &amp; Union Territories ({otherStates.length})
          </summary>
          <div className="mt-3 flex flex-wrap gap-2">
            {otherStates.map((st) => (
              <Link
                key={st.slug}
                href={`/jobs/india/${st.slug}`}
                className="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 hover:border-orange-400 hover:text-orange-600 dark:border-slate-700 dark:text-slate-300"
              >
                {st.name}
              </Link>
            ))}
          </div>
        </details>
      </Card>

      <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
        <JobExplorer
          title="India Developer Jobs"
          subtitle="Live developer jobs located in India (plus configure ADZUNA_APP_ID in .env for expanded India aggregator coverage)."
          fixedCountry="India"
          showCountryFilter={false}
          showIndiaLocationFilters
        />
      </Suspense>

      {/* Indian Job Portals (External Search) */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Indian Job Portals — Direct Search Links
            </h2>
            <p className="text-xs text-slate-500">
              These Indian portals do not provide unrestricted free public APIs. Each link opens live search results for React / Next.js / Frontend roles in Ahmedabad &amp; India.
            </p>
          </div>
          <Badge variant="outline">EXTERNAL SEARCH</Badge>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {INDIAN_JOB_PORTALS.map((portal) => (
            <div
              key={portal.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 p-3.5 dark:border-slate-800"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {portal.name}
                  </span>
                  <Badge variant="secondary">{portal.sourceCategory}</Badge>
                </div>
                <p className="mt-1 text-xs text-slate-600 dark:text-slate-400">
                  {portal.description}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  {portal.apiStatus}
                </p>
              </div>
              <div className="mt-3 flex flex-wrap gap-1.5">
                <a
                  href={portal.buildSearchUrl("React Next.js Frontend Developer", "Ahmedabad, Gujarat")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-[#FFF7ED] px-2.5 py-1 text-xs font-medium text-orange-800 hover:bg-orange-100 dark:bg-orange-950/50 dark:text-amber-300"
                >
                  Ahmedabad <ArrowRight className="h-3 w-3" />
                </a>
                <a
                  href={portal.buildSearchUrl("Frontend Developer React", "India")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
                >
                  All India <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
