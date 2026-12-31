"use client";

import React, { Suspense } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import { Code2, ExternalLink, RefreshCw } from "lucide-react";
import { FreelanceProject, UnifiedJob } from "@/types/job";
import { cn, formatRelativeDate } from "@/lib/utils";
import { FreelanceCard } from "@/components/freelance-card";
import { GujaratCompanyAuditSection } from "@/components/gujarat-company-audit";
import { JobCard } from "@/components/job-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

const PHP_TABS = [
  { id: "php-jobs", label: "All PHP Jobs" },
  { id: "laravel-jobs", label: "Laravel Developer Jobs" },
  { id: "remote-php", label: "Remote PHP Jobs" },
  { id: "remote-laravel", label: "Remote Laravel Jobs" },
  { id: "php-freelance", label: "PHP Freelance Projects" },
  { id: "laravel-freelance", label: "Laravel Freelance Projects" },
  { id: "gujarat-php", label: "Gujarat PHP Jobs" },
  { id: "ahmedabad", label: "Ahmedabad Jobs" },
  { id: "gandhinagar", label: "Gandhinagar Jobs" },
];

function buildPhpPortalLinks(tab: string) {
  const isLaravel = tab.includes("laravel");
  const keyword = isLaravel ? "Laravel Developer" : "PHP Laravel Developer";
  const location =
    tab === "ahmedabad"
      ? "Ahmedabad, Gujarat, India"
      : tab === "gandhinagar"
      ? "Gandhinagar, Gujarat, India"
      : tab === "gujarat-php"
      ? "Gujarat, India"
      : tab.startsWith("remote")
      ? "Remote"
      : "Ahmedabad, Gujarat, India";

  return {
    keyword,
    location,
    links: [
      {
        name: "LinkedIn",
        url: `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
          keyword
        )}&location=${encodeURIComponent(location)}`,
      },
      {
        name: "Indeed",
        url: `https://in.indeed.com/jobs?q=${encodeURIComponent(
          keyword
        )}&l=${encodeURIComponent(location)}`,
      },
      {
        name: "Glassdoor",
        url: `https://www.glassdoor.co.in/Job/india-${keyword
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}-jobs-SRCH_IL.0,5_IN115.htm`,
      },
      {
        name: "Naukri",
        url: `https://www.naukri.com/${keyword
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")}-jobs-in-${
          tab === "gandhinagar" ? "gandhinagar" : "ahmedabad"
        }`,
      },
    ],
  };
}

function PhpLaravelInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawTab = searchParams.get("tab") || "php-jobs";
  const activeTab =
    rawTab === "remote-php-laravel" ? "remote-php" : rawTab;

  const isFreelanceTab =
    activeTab === "php-freelance" || activeTab === "laravel-freelance";

  const jobsQueryString = (() => {
    const sp = new URLSearchParams({ limit: "30", sort: "latest" });
    if (activeTab === "php-jobs") sp.set("category", "php");
    else if (activeTab === "laravel-jobs") sp.set("category", "laravel");
    else if (activeTab === "remote-php") {
      sp.set("category", "php");
      sp.set("remoteOnly", "true");
    } else if (activeTab === "remote-laravel") {
      sp.set("category", "laravel");
      sp.set("remoteOnly", "true");
    } else if (activeTab === "gujarat-php") {
      sp.set("category", "php");
      sp.set("state", "Gujarat");
    } else if (activeTab === "ahmedabad") {
      sp.set("category", "php");
      sp.set("city", "Ahmedabad");
    } else if (activeTab === "gandhinagar") {
      sp.set("category", "php");
      sp.set("city", "Gandhinagar");
    }
    return sp.toString();
  })();

  const {
    data: jobsData,
    isLoading: jobsLoading,
    isFetching: jobsFetching,
    refetch: refetchJobs,
  } = useQuery<{
    jobs: UnifiedJob[];
    total: number;
    lastSyncedAt: string;
  }>({
    queryKey: ["php-laravel-jobs", jobsQueryString],
    enabled: !isFreelanceTab,
    queryFn: async () => {
      const res = await fetch(`/api/jobs?${jobsQueryString}`);
      if (!res.ok) throw new Error("Failed to load PHP/Laravel jobs");
      return res.json();
    },
  });

  const {
    data: freelanceData,
    isLoading: freelanceLoading,
    isFetching: freelanceFetching,
    refetch: refetchFreelance,
  } = useQuery<{
    projects: FreelanceProject[];
    total: number;
    lastSyncedAt: string;
  }>({
    queryKey: ["php-laravel-freelance", activeTab],
    enabled: isFreelanceTab,
    queryFn: async () => {
      const tech = activeTab === "laravel-freelance" ? "laravel" : "php";
      const res = await fetch(`/api/freelance?tech=${tech}`);
      if (!res.ok) throw new Error("Failed to load PHP/Laravel freelance projects");
      return res.json();
    },
  });

  const portalInfo = buildPhpPortalLinks(activeTab);

  const isLoading = isFreelanceTab ? freelanceLoading : jobsLoading;
  const isFetching = isFreelanceTab ? freelanceFetching : jobsFetching;
  const lastSyncedAt = isFreelanceTab
    ? freelanceData?.lastSyncedAt
    : jobsData?.lastSyncedAt;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1.5 flex items-center gap-2">
            <Badge variant="default">Independent PHP &amp; Laravel Hub</Badge>
            <Badge variant="success">Gujarat &amp; Remote Priority</Badge>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            PHP &amp; Laravel Opportunities
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Dedicated PHP &amp; Laravel job and direct project workspace — completely separate from React &amp; Frontend listings.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {lastSyncedAt && (
            <Badge variant="outline">
              Last Updated: {formatRelativeDate(lastSyncedAt)}
            </Badge>
          )}
          <Button
            variant="outline"
            size="sm"
            loading={isFetching}
            onClick={() => (isFreelanceTab ? refetchFreelance() : refetchJobs())}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
        </div>
      </div>

      {/* 9 Dedicated Tabs */}
      <div className="flex flex-wrap gap-1.5 border-b border-slate-200 pb-3 dark:border-slate-800">
        {PHP_TABS.map((tab) => {
          const active = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => router.push(`/php-laravel?tab=${tab.id}`)}
              className={cn(
                "rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer",
                active
                  ? "bg-[#1D4ED8] text-white"
                  : "border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
              )}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Legitimate Portal Search Bar */}
      <Card className="p-4 flex flex-wrap items-center justify-between gap-3">
        <div className="text-xs text-slate-600 dark:text-slate-400">
          Direct verified search for{" "}
          <strong className="text-slate-900 dark:text-white">
            {portalInfo.keyword}
          </strong>{" "}
          ({portalInfo.location}):
        </div>
        <div className="flex flex-wrap gap-2">
          {portalInfo.links.map((l) => (
            <a
              key={l.name}
              href={l.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                {l.name} <ExternalLink className="h-3 w-3" />
              </Button>
            </a>
          ))}
        </div>
      </Card>

      {/* Results */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-52 rounded-xl" />
          ))}
        </div>
      ) : isFreelanceTab ? (
        !freelanceData?.projects.length ? (
          <Card className="p-8 text-center space-y-2">
            <Code2 className="mx-auto h-7 w-7 text-slate-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              No direct {activeTab === "laravel-freelance" ? "Laravel" : "PHP"} freelance contracts found in current live feeds
            </h2>
            <p className="text-sm text-slate-500">
              Use the LinkedIn, Indeed, Naukri, and Gujarat company career links below for direct PHP/Laravel contract openings.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {freelanceData.projects.map((p) => (
              <FreelanceCard key={p.id} project={p} />
            ))}
          </div>
        )
      ) : !jobsData?.jobs.length ? (
        <Card className="p-8 text-center space-y-2">
          <Code2 className="mx-auto h-7 w-7 text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            No active PHP/Laravel listings matched this tab in live APIs
          </h2>
          <p className="text-sm text-slate-500">
            Use the verified LinkedIn, Indeed, Glassdoor, Naukri, and Gujarat company career links to open live listings directly.
          </p>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {jobsData.jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      {/* Live Audited Gujarat PHP & Laravel IT Company Career Pages */}
      <GujaratCompanyAuditSection defaultTech="php-laravel" />
    </div>
  );
}

export default function PhpLaravelPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      <PhpLaravelInner />
    </Suspense>
  );
}
