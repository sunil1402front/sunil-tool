"use client";

import React from "react";
import Link from "next/link";
import { History, Trash2 } from "lucide-react";
import { useAppStore } from "@/components/providers";
import { JobCard } from "@/components/job-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function RecentlyViewedPage() {
  const { recentlyViewed, clearRecentlyViewed } = useAppStore();

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            Recently Viewed ({recentlyViewed.length})
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Opportunities you inspected recently so you can revisit or apply anytime.
          </p>
        </div>

        {recentlyViewed.length > 0 && (
          <Button variant="outline" size="sm" onClick={clearRecentlyViewed}>
            <Trash2 className="h-3.5 w-3.5" />
            Clear History
          </Button>
        )}
      </div>

      {recentlyViewed.length === 0 ? (
        <Card className="p-10 text-center space-y-3">
          <History className="mx-auto h-8 w-8 text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            No recently viewed opportunities
          </h2>
          <p className="text-sm text-slate-500">
            Open any job or freelance project details to track it here.
          </p>
          <Link href="/" className="inline-block">
            <Button size="sm">Back to Dashboard</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {recentlyViewed.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
