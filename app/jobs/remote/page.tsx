import React, { Suspense } from "react";
import { JobExplorer } from "@/components/job-explorer";
import { Skeleton } from "@/components/ui/skeleton";

export default function RemoteJobsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      <JobExplorer
        title="Remote Developer Jobs"
        subtitle="Distinguishing Worldwide Remote (open from India), Country-specific, Timezone-specific, and Location-restricted roles."
        fixedRemoteOnly
      />
    </Suspense>
  );
}
