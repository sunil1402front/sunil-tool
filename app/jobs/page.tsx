import React, { Suspense } from "react";
import { AllJobsClient } from "./all-jobs-client";
import { Skeleton } from "@/components/ui/skeleton";

export default function AllJobsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      <AllJobsClient />
    </Suspense>
  );
}
