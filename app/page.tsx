"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Bookmark,
  Briefcase,
  Building2,
  CheckCircle2,
  Code2,
  ExternalLink,
  Globe2,
  Laptop,
  MapPin,
  RefreshCw,
  Search,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import { ApiSourceStatus, FreelanceProject, UnifiedJob } from "@/types/job";
import { COMPANY_DIRECTORY } from "@/lib/companies";
import { calculateJobMatch } from "@/lib/matching";
import { formatRelativeDate } from "@/lib/utils";
import { useAppStore } from "@/components/providers";
import { GujaratPriorityHub } from "@/components/gujarat-priority-hub";
import { JobCard } from "@/components/job-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

interface DashboardJobsResponse {
  jobs: UnifiedJob[];
  total: number;
  lastSyncedAt: string;
  sources: ApiSourceStatus[];
  stats: {
    totalJobs: number;
    indiaJobs: number;
    gujaratJobs: number;
    remoteJobs: number;
    internationalJobs: number;
    directCompanyJobs: number;
    recentJobs: number;
    worldwideRemoteFromIndia: number;
  };
}

interface FreelanceResponse {
  projects: FreelanceProject[];
  total: number;
}

export default function DashboardPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { savedJobs, profile, checkAlertsAgainstJobs, showToast } = useAppStore();
  const [heroSearch, setHeroSearch] = useState("");
  const [syncing, setSyncing] = useState(false);

  const { data: jobsData, isLoading: jobsLoading } =
    useQuery<DashboardJobsResponse>({
      queryKey: ["dashboard-jobs"],
      queryFn: async () => {
        const res = await fetch("/api/jobs?limit=40&sort=latest");
        if (!res.ok) throw new Error("Failed to fetch jobs");
        return res.json();
      },
    });

  const { data: freelanceData, isLoading: freelanceLoading } =
    useQuery<FreelanceResponse>({
      queryKey: ["dashboard-freelance"],
      queryFn: async () => {
        const res = await fetch("/api/freelance?q=react+nextjs+frontend");
        if (!res.ok) throw new Error("Failed to fetch freelance projects");
        return res.json();
      },
    });

  useEffect(() => {
    if (jobsData?.jobs?.length) {
      checkAlertsAgainstJobs(jobsData.jobs);
    }
  }, [jobsData?.jobs, checkAlertsAgainstJobs]);

  const handleForceSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/sync", { method: "POST" });
      if (res.ok) {
        await queryClient.invalidateQueries({ queryKey: ["dashboard-jobs"] });
        await queryClient.invalidateQueries({ queryKey: ["jobs"] });
        showToast("⚙️ Live job sources synchronized!", "success", "sync-done");
      } else {
        showToast("❌ Something went wrong. Please try again.", "error", "sync-err");
      }
    } catch {
      showToast("❌ Something went wrong. Please try again.", "error", "sync-err");
    } finally {
      setSyncing(false);
    }
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push(
      heroSearch.trim()
        ? `/jobs?q=${encodeURIComponent(heroSearch.trim())}`
        : "/jobs"
    );
  };

  const recommendedJobs = React.useMemo(() => {
    if (!jobsData?.jobs) return [];
    return [...jobsData.jobs]
      .sort(
        (a, b) =>
          calculateJobMatch(b, profile).score -
          calculateJobMatch(a, profile).score
      )
      .slice(0, 6);
  }, [jobsData?.jobs, profile]);

  const latestJobs = jobsData?.jobs.slice(0, 6) ?? [];

  const statCards = [
    {
      label: "Total Live Jobs",
      value: jobsData?.stats.totalJobs ?? 0,
      icon: Briefcase,
      href: "/jobs",
      color: "text-orange-600 bg-[#FFF7ED] dark:bg-orange-950/50 dark:text-amber-400",
    },
    {
      label: "India Jobs",
      value: jobsData?.stats.indiaJobs ?? 0,
      icon: MapPin,
      href: "/jobs/india",
      color: "text-amber-700 bg-amber-50 dark:bg-amber-950/50 dark:text-amber-400",
    },
    {
      label: "Gujarat Jobs",
      value: jobsData?.stats.gujaratJobs ?? 0,
      icon: MapPin,
      href: "/jobs/india/gujarat",
      color: "text-[#16A34A] bg-green-50 dark:bg-green-950/50 dark:text-green-400",
    },
    {
      label: "Remote Jobs",
      value: jobsData?.stats.remoteJobs ?? 0,
      icon: Laptop,
      href: "/jobs/remote",
      color: "text-orange-700 bg-orange-50 dark:bg-orange-950/50 dark:text-orange-400",
    },
    {
      label: "International Jobs",
      value: jobsData?.stats.internationalJobs ?? 0,
      icon: Globe2,
      href: "/jobs/international",
      color: "text-amber-600 bg-[#FFF7ED] dark:bg-stone-800 dark:text-amber-300",
    },
    {
      label: "Freelance Projects",
      value: freelanceData?.total ?? 0,
      icon: Code2,
      href: "/freelance",
      color: "text-orange-800 bg-orange-100/70 dark:bg-stone-800 dark:text-orange-300",
    },
    {
      label: "Recently Posted (7d)",
      value: jobsData?.stats.recentJobs ?? 0,
      icon: TrendingUp,
      href: "/jobs?datePosted=7d",
      color: "text-amber-700 bg-amber-50 dark:bg-stone-800 dark:text-amber-400",
    },
    {
      label: "Direct Company ATS",
      value: jobsData?.stats.directCompanyJobs ?? 0,
      icon: Building2,
      href: "/companies",
      color: "text-orange-700 bg-[#FFF7ED] dark:bg-stone-800 dark:text-orange-300",
    },
    {
      label: "Saved Jobs",
      value: savedJobs.length,
      icon: Bookmark,
      href: "/saved",
      color: "text-orange-600 bg-orange-50 dark:bg-stone-800 dark:text-amber-300",
    },
    {
      label: "Worldwide Open to India",
      value: jobsData?.stats.worldwideRemoteFromIndia ?? 0,
      icon: Sparkles,
      href: "/jobs/remote",
      color: "text-[#16A34A] bg-green-50 dark:bg-green-950/50 dark:text-green-400",
    },
  ];

  return (
    <div className="space-y-6">
      {/* Hero Banner */}
      <Card className="border-orange-200 bg-gradient-to-r from-[#FFF7ED] via-amber-50 to-orange-100/80 p-6 text-[#292524] dark:border-orange-900/50 dark:from-stone-900 dark:via-stone-900 dark:to-orange-950/30 dark:text-stone-100">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-3 py-1 text-xs font-semibold text-orange-800 dark:text-amber-300">
              <CheckCircle2 className="h-3.5 w-3.5 text-orange-600" />
              sunil.dev • Live APIs + Direct Company ATS • Gujarat &amp; Global
            </div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl text-[#292524] dark:text-white">
              Find Live Frontend, React &amp; Next.js Opportunities
            </h1>
            <p className="text-sm text-[#78716C] dark:text-stone-300">
              Aggregating verified listings from Gujarat official career pages, Remotive, Arbeitnow, Jobicy, Remote OK, Freelancer.com, and Greenhouse/Lever/Ashby ATS boards.
            </p>
          </div>

          <form
            onSubmit={handleSearchSubmit}
            className="flex w-full max-w-md items-center gap-2 rounded-2xl border border-[#F3E8DD] bg-white p-1.5 shadow-sm dark:border-stone-700 dark:bg-stone-950"
          >
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#78716C]" />
              <Input
                value={heroSearch}
                onChange={(e) => setHeroSearch(e.target.value)}
                placeholder="React, Next.js, TypeScript, Surat..."
                className="border-0 bg-transparent pl-9 shadow-none focus-visible:ring-0"
              />
            </div>
            <Button type="submit" size="sm">
              Find Jobs
            </Button>
          </form>
        </div>

        {/* Quick India & Role Pills */}
        <div className="mt-4 flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium text-[#78716C]">Quick jump:</span>
          {[
            { label: "Gujarat (Surat, Ahmedabad)", href: "/jobs/india/gujarat" },
            { label: "Bangalore", href: "/jobs/india/karnataka/bangalore" },
            { label: "Mumbai & Pune", href: "/jobs/india/maharashtra" },
            { label: "Remote Worldwide", href: "/jobs/remote" },
            { label: "React & Next.js", href: "/jobs?q=react" },
            { label: "Freelance Projects", href: "/freelance" },
          ].map((pill) => (
            <Link
              key={pill.href}
              href={pill.href}
              className="rounded-full border border-[#F3E8DD] bg-white/90 px-3 py-1 text-xs font-medium text-[#292524] transition-colors hover:border-orange-300 hover:bg-[#FFF7ED] dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200"
            >
              {pill.label}
            </Link>
          ))}
        </div>
      </Card>

      {/* Opportunity Statistics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href}>
              <Card className="p-4 transition-all hover:border-orange-300 hover:shadow-xs dark:hover:border-orange-700">
                <div className="flex items-center justify-between">
                  <div className={`rounded-lg p-2 ${stat.color}`}>
                    <Icon className="h-4 w-4" />
                  </div>
                  <ArrowRight className="h-3.5 w-3.5 text-slate-400" />
                </div>
                <div className="mt-3 text-2xl font-bold text-slate-900 dark:text-white">
                  {jobsLoading ? "—" : stat.value}
                </div>
                <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                  {stat.label}
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Priority #1: Gujarat Hiring Hub */}
      <GujaratPriorityHub />

      {/* Live Sync Health Bar */}
      <Card className="p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-500">
              Live Data Sources:
            </span>
            {jobsData?.sources.map((src) => (
              <Badge
                key={src.id}
                variant={
                  src.status === "healthy"
                    ? "success"
                    : src.status === "unconfigured"
                    ? "secondary"
                    : "warning"
                }
                title={src.error || `${src.jobCount} jobs synced`}
              >
                {src.name}: {src.status === "unconfigured" ? "Optional Key" : `${src.jobCount}`}
              </Badge>
            ))}
          </div>
          <div className="flex items-center gap-3">
            {jobsData?.lastSyncedAt && (
              <span className="text-xs text-slate-500">
                Last fetched {formatRelativeDate(jobsData.lastSyncedAt)}
              </span>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={handleForceSync}
              disabled={syncing}
            >
              <RefreshCw className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`} />
              Sync Now
            </Button>
          </div>
        </div>
      </Card>

      {/* Recommended Jobs (Smart Match) */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Recommended for Your Profile
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Scored by skills ({profile.skills.slice(0, 4).join(", ")}), experience, and location preference
            </p>
          </div>
          <Link href="/profile">
            <Button variant="ghost" size="sm">
              Edit Match Profile
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {jobsLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {recommendedJobs.map((job) => (
              <JobCard key={`rec-${job.id}`} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* Latest Live Jobs */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Latest Live Jobs
          </h2>
          <Link href="/jobs">
            <Button variant="ghost" size="sm">
              View All Jobs
              <ArrowRight className="h-4 w-4" />
            </Button>
          </Link>
        </div>

        {jobsLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {latestJobs.map((job) => (
              <JobCard key={`latest-${job.id}`} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* Latest Freelance & Top Hiring Companies */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Latest Freelance */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Latest Freelance Projects
              </h2>
              <p className="text-xs text-slate-500">
                Live React, Next.js &amp; Frontend projects from Freelancer.com
              </p>
            </div>
            <Link href="/freelance">
              <Button variant="outline" size="sm">
                Explore All
              </Button>
            </Link>
          </div>

          {freelanceLoading ? (
            <div className="space-y-3">
              <Skeleton className="h-20 w-full" />
              <Skeleton className="h-20 w-full" />
            </div>
          ) : (
            <div className="space-y-3">
              {(freelanceData?.projects ?? []).slice(0, 4).map((p) => (
                <div
                  key={p.id}
                  className="flex items-start justify-between gap-3 rounded-lg border border-slate-100 p-3 dark:border-slate-800"
                >
                  <div className="min-w-0">
                    <Link
                      href={`/freelance/${encodeURIComponent(p.id)}`}
                      className="line-clamp-1 text-sm font-semibold text-slate-900 hover:text-orange-600 dark:text-slate-100"
                    >
                      {p.title}
                    </Link>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                      <Badge variant="purple">{p.budgetType}</Badge>
                      {p.budgetMin != null && (
                        <span>
                          {p.budgetMin}–{p.budgetMax} {p.currency}
                        </span>
                      )}
                      <span>• {formatRelativeDate(p.postedAt)}</span>
                    </div>
                  </div>
                  <a
                    href={p.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="shrink-0"
                  >
                    <Button variant="outline" size="sm">
                      Bid <ExternalLink className="h-3 w-3" />
                    </Button>
                  </a>
                </div>
              ))}
            </div>
          )}
        </Card>

        {/* Top Hiring Companies */}
        <Card className="p-5 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-slate-900 dark:text-white">
                Top Hiring Companies &amp; Gujarat IT Hubs
              </h2>
              <p className="text-xs text-slate-500">
                Direct ATS integrations + verified official career pages
              </p>
            </div>
            <Link href="/companies">
              <Button variant="outline" size="sm">
                Directory ({COMPANY_DIRECTORY.length})
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
            {COMPANY_DIRECTORY.slice(0, 8).map((c) => (
              <Link
                key={c.slug}
                href={`/companies/${c.slug}`}
                className="flex items-center justify-between rounded-lg border border-slate-100 p-3 transition-colors hover:border-orange-300 dark:border-slate-800 dark:hover:border-orange-700"
              >
                <div className="min-w-0">
                  <div className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                    {c.name}
                  </div>
                  <div className="truncate text-xs text-slate-500">
                    {c.headquarters}
                  </div>
                </div>
                {c.atsType && c.atsType !== "none" ? (
                  <Badge variant="success">Live ATS</Badge>
                ) : (
                  <Badge variant="outline">Careers</Badge>
                )}
              </Link>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}
