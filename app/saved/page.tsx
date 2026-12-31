"use client";

import React from "react";
import Link from "next/link";
import { Bookmark } from "lucide-react";
import { useAppStore } from "@/components/providers";
import { JobCard } from "@/components/job-card";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function SavedJobsPage() {
  const { savedJobs } = useAppStore();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
          Saved Jobs ({savedJobs.length})
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Bookmarked developer opportunities and freelance projects ready to review and apply.
        </p>
      </div>

      {savedJobs.length === 0 ? (
        <Card className="p-10 text-center space-y-3">
          <Bookmark className="mx-auto h-8 w-8 text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            No saved jobs yet
          </h2>
          <p className="text-sm text-slate-500">
            Click the bookmark icon on any card to save it here.
          </p>
          <Link href="/" className="inline-block">
            <Button size="sm">Browse Opportunities</Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {savedJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}
    </div>
  );
}
