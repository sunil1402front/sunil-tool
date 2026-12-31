"use client";

import { useSearchParams } from "next/navigation";
import { JobExplorer } from "@/components/job-explorer";

export function AllJobsClient() {
  const sp = useSearchParams();
  const initialQuery = sp.get("q") || "";

  return (
    <JobExplorer
      title="Find Developer Opportunities"
      subtitle="Search React, Frontend, Next.js, Web, PHP & Laravel jobs across direct company pages, remote boards, and Gujarat hubs."
      initialQuery={initialQuery}
      showGujaratCities
    />
  );
}
