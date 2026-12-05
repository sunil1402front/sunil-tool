"use client";

import { useSearchParams } from "next/navigation";
import { JobExplorer } from "@/components/job-explorer";

export function AllJobsClient() {
  const sp = useSearchParams();
  const initialQuery = sp.get("q") || "";

  return (
    <JobExplorer
      title="Find Developer Jobs"
      subtitle="Search live Frontend, React.js, Next.js, JavaScript & TypeScript roles across India and global remote markets."
      initialQuery={initialQuery}
      showIndiaLocationFilters
    />
  );
}
