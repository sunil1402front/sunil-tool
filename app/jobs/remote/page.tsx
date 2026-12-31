import React, { Suspense } from "react";
import { JobExplorer } from "@/components/job-explorer";
import { Skeleton } from "@/components/ui/skeleton";

export default function RemoteJobsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      <JobExplorer
        title="Remote Developer Jobs"
        subtitle="Verified remote React, Frontend, Next.js, Web, PHP & Laravel roles from official company boards and public APIs."
        fixedRemoteOnly
        showLocationFilter={false}
      />
    </Suspense>
  );
}
