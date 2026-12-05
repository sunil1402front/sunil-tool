"use client";

import React, { Suspense, useState } from "react";
import { INTERNATIONAL_COUNTRIES } from "@/lib/locations";
import { JobExplorer } from "@/components/job-explorer";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

function InternationalJobsInner() {
  const [selectedCountry, setSelectedCountry] = useState("all");

  return (
    <div className="space-y-6">
      <Card className="p-4">
        <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-slate-500">
          Select Country or Worldwide Remote
        </div>
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedCountry("all")}
            className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
              selectedCountry === "all"
                ? "bg-amber-500 text-white"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
            }`}
          >
            All International
          </button>
          {INTERNATIONAL_COUNTRIES.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setSelectedCountry(c)}
              className={`rounded-full px-3 py-1 text-xs font-medium cursor-pointer transition-colors ${
                selectedCountry === c
                  ? "bg-amber-500 text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
      </Card>

      <JobExplorer
        key={selectedCountry}
        title={
          selectedCountry === "all"
            ? "International Developer Jobs"
            : `${selectedCountry} Developer Jobs`
        }
        subtitle="Filter by country, visa sponsorship, relocation, and worldwide remote jobs that can be performed from India."
        fixedCountry={selectedCountry === "all" ? undefined : selectedCountry}
        showCountryFilter={false}
      />
    </div>
  );
}

export default function InternationalJobsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      <InternationalJobsInner />
    </Suspense>
  );
}
