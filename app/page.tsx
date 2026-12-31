"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  ArrowRight,
  Atom,
  Briefcase,
  Building2,
  Code2,
  Globe,
  Laptop,
  LayoutTemplate,
  MapPin,
  RefreshCw,
  Search,
  Server,
  Terminal,
} from "lucide-react";
import { ApiSourceStatus, FreelanceProject, UnifiedJob } from "@/types/job";
import { matchesDeveloperCategory } from "@/lib/adapters/helpers";
import { scoreOpportunityPriority } from "@/lib/job-sources/search/query-engine";
import { formatRelativeDate } from "@/lib/utils";
import { useAppStore } from "@/components/providers";
import { FreelanceCard } from "@/components/freelance-card";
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
    reactJobs: number;
    nextjsJobs: number;
    frontendJobs: number;
    webJobs: number;
    phpJobs: number;
    laravelJobs: number;
    gujaratJobs: number;
    ahmedabadGandhinagarJobs: number;
    remoteJobs: number;
    freelanceProjects: number;
  };
}

interface DashboardFreelanceResponse {
  projects: FreelanceProject[];
  total: number;
}

function SectionHeader({
  title,
  subtitle,
  href,
}: {
  title: string;
  subtitle: string;
  href: string;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-2">
      <div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          {title}
        </h2>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>
      <Link href={href}>
        <Button variant="ghost" size="sm" className="text-[#1D4ED8] dark:text-blue-400">
          View all
          <ArrowRight className="h-3.5 w-3.5" />
        </Button>
      </Link>
    </div>
  );
}

export default function DashboardPage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { showToast } = useAppStore();
  const [heroSearch, setHeroSearch] = useState("");
  const [syncing, setSyncing] = useState(false);

  const { data: jobsData, isLoading: jobsLoading } =
    useQuery<DashboardJobsResponse>({
      queryKey: ["dashboard-jobs"],
      queryFn: async () => {
        const res = await fetch("/api/jobs?limit=100&sort=priority");
        if (!res.ok) throw new Error("Failed to fetch jobs");
        return res.json();
      },
    });

  const { data: freelanceData, isLoading: freelanceLoading } =
    useQuery<DashboardFreelanceResponse>({
      queryKey: ["dashboard-freelance"],
      queryFn: async () => {
        const res = await fetch("/api/freelance");
        if (!res.ok) throw new Error("Failed to fetch freelance projects");
        return res.json();
      },
    });

  const handleForceSync = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/sync", { method: "POST" });
      if (res.ok) {
        await queryClient.invalidateQueries({ queryKey: ["dashboard-jobs"] });
        await queryClient.invalidateQueries({ queryKey: ["dashboard-freelance"] });
        await queryClient.invalidateQueries({ queryKey: ["jobs"] });
        showToast("Opportunities refreshed from live sources", "success", "sync-done");
      } else {
        showToast("Unable to refresh right now", "error", "sync-err");
      }
    } catch {
      showToast("Unable to refresh right now", "error", "sync-err");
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

  const allJobs = jobsData?.jobs ?? [];

  const recommendedJobs = [...allJobs]
    .filter(
      (j) =>
        matchesDeveloperCategory(j, "react") ||
        matchesDeveloperCategory(j, "frontend") ||
        matchesDeveloperCategory(j, "nextjs") ||
        matchesDeveloperCategory(j, "web")
    )
    .sort((a, b) => scoreOpportunityPriority(b) - scoreOpportunityPriority(a))
    .slice(0, 6);

  const latestRemoteJobs = [...allJobs]
    .filter((j) => (j.isRemote || j.workMode === "Remote") && j.opportunityType !== "freelance")
    .sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime())
    .slice(0, 6);

  const latestFreelanceProjects = (freelanceData?.projects ?? []).slice(0, 4);

  const ahmedabadGandhinagarJobs = [...allJobs]
    .filter((j) =>
      /ahmedabad|gandhinagar|gift city|gujarat/i.test(
        `${j.location} ${j.city} ${j.state}`
      )
    )
    .sort((a, b) => {
      const aAhm = /ahmedabad|gandhinagar|gift city/i.test(`${a.location} ${a.city}`) ? 1 : 0;
      const bAhm = /ahmedabad|gandhinagar|gift city/i.test(`${b.location} ${b.city}`) ? 1 : 0;
      if (bAhm !== aAhm) return bAhm - aAhm;
      return new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime();
    })
    .slice(0, 6);

  const reactNextJobs = [...allJobs]
    .filter(
      (j) =>
        matchesDeveloperCategory(j, "react") ||
        matchesDeveloperCategory(j, "nextjs")
    )
    .sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime())
    .slice(0, 6);

  const phpLaravelJobs = [...allJobs]
    .filter(
      (j) =>
        matchesDeveloperCategory(j, "php") ||
        matchesDeveloperCategory(j, "laravel")
    )
    .sort((a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime())
    .slice(0, 6);

  const healthySourceCount = (jobsData?.sources ?? []).filter(
    (s) => s.status === "healthy"
  ).length;

  const statCards = [
    {
      label: "Total Active Developer Jobs",
      value: jobsData?.stats.totalJobs ?? 0,
      icon: Briefcase,
      href: "/jobs",
      accent: "text-[#1D4ED8] bg-blue-50 dark:bg-blue-950/50 dark:text-blue-400",
    },
    {
      label: "React Jobs",
      value: jobsData?.stats.reactJobs ?? 0,
      icon: Atom,
      href: "/jobs/category/react",
      accent: "text-sky-700 bg-sky-50 dark:bg-sky-950/50 dark:text-sky-400",
    },
    {
      label: "Next.js Jobs",
      value: jobsData?.stats.nextjsJobs ?? 0,
      icon: Terminal,
      href: "/jobs/category/nextjs",
      accent: "text-slate-800 bg-slate-100 dark:bg-slate-800 dark:text-slate-200",
    },
    {
      label: "Frontend Jobs",
      value: jobsData?.stats.frontendJobs ?? 0,
      icon: LayoutTemplate,
      href: "/jobs/category/frontend",
      accent: "text-blue-700 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-300",
    },
    {
      label: "Web Developer Jobs",
      value: jobsData?.stats.webJobs ?? 0,
      icon: Globe,
      href: "/jobs/category/web",
      accent: "text-indigo-700 bg-indigo-50 dark:bg-indigo-950/50 dark:text-indigo-400",
    },
    {
      label: "PHP Jobs",
      value: jobsData?.stats.phpJobs ?? 0,
      icon: Code2,
      href: "/php-laravel?tab=php-jobs",
      accent: "text-violet-700 bg-violet-50 dark:bg-violet-950/50 dark:text-violet-300",
    },
    {
      label: "Laravel Jobs",
      value: jobsData?.stats.laravelJobs ?? 0,
      icon: Server,
      href: "/php-laravel?tab=laravel-jobs",
      accent: "text-rose-700 bg-rose-50 dark:bg-rose-950/50 dark:text-rose-300",
    },
    {
      label: "Remote Jobs",
      value: jobsData?.stats.remoteJobs ?? 0,
      icon: Laptop,
      href: "/jobs/remote",
      accent: "text-emerald-700 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-400",
    },
    {
      label: "Gujarat Jobs",
      value: jobsData?.stats.gujaratJobs ?? 0,
      icon: MapPin,
      href: "/jobs/onsite",
      accent: "text-emerald-800 bg-emerald-50 dark:bg-emerald-950/50 dark:text-emerald-300",
    },
    {
      label: "Freelance Projects",
      value: freelanceData?.total ?? jobsData?.stats.freelanceProjects ?? 0,
      icon: Building2,
      href: "/freelance",
      accent: "text-amber-700 bg-amber-50 dark:bg-amber-950/50 dark:text-amber-300",
    },
  ];

  return (
    <div className="space-y-8">
      {/* Top Overview Bar */}
      <Card className="p-6">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-1.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="default">
                Unified Aggregation Engine ({healthySourceCount} Healthy Sources)
              </Badge>
              {jobsData?.lastSyncedAt && (
                <Badge variant="outline">
                  Last Updated: {formatRelativeDate(jobsData.lastSyncedAt)}
                </Badge>
              )}
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              Developer Opportunity Dashboard
            </h1>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              One centralized pipeline collecting genuine React, Next.js, Frontend, Web, PHP &amp; Laravel opportunities from permitted APIs and official company boards.
            </p>
          </div>

          <div className="flex w-full max-w-lg flex-col gap-2 sm:flex-row">
            <form onSubmit={handleSearchSubmit} className="flex flex-1 gap-2">
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <Input
                  value={heroSearch}
                  onChange={(e) => setHeroSearch(e.target.value)}
                  placeholder="Search React, Next.js, Laravel jobs or companies..."
                  className="pl-9"
                />
              </div>
              <Button type="submit">Search</Button>
            </form>
            <Button
              variant="outline"
              onClick={handleForceSync}
              loading={syncing}
              title="Refresh live sources"
            >
              {!syncing && <RefreshCw className="h-4 w-4" />}
              Refresh
            </Button>
          </div>
        </div>
      </Card>

      {/* Top 10 Statistics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {statCards.map((stat) => {
          const Icon = stat.icon;
          return (
            <Link key={stat.label} href={stat.href}>
              <Card className="flex items-center justify-between p-4 hover:border-blue-300 dark:hover:border-blue-700">
                <div className="min-w-0 pr-2">
                  <div className="truncate text-xs font-medium text-slate-500 dark:text-slate-400">
                    {stat.label}
                  </div>
                  <div className="mt-1 text-2xl font-bold text-slate-900 dark:text-white">
                    {jobsLoading ? "—" : stat.value}
                  </div>
                </div>
                <div className={`shrink-0 rounded-lg p-2 ${stat.accent}`}>
                  <Icon className="h-4 w-4" />
                </div>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* 1. Recommended For You */}
      <section className="space-y-3">
        <SectionHeader
          title="Recommended For You"
          subtitle="Prioritizing React, Frontend, Next.js, and Web Developer opportunities"
          href="/jobs/category/react"
        />
        {jobsLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : recommendedJobs.length === 0 ? (
          <Card className="p-6 text-sm text-slate-500">
            No matching React/Frontend/Next.js/Web jobs available right now. Try refreshing sources.
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {recommendedJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* 2. Latest Remote Jobs */}
      <section className="space-y-3">
        <SectionHeader
          title="Latest Remote Jobs"
          subtitle="Verified remote openings across React, Next.js, Web, PHP, and Laravel"
          href="/jobs/remote"
        />
        {jobsLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : latestRemoteJobs.length === 0 ? (
          <Card className="p-6 text-sm text-slate-500">
            No remote jobs loaded yet.
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {latestRemoteJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* 3. Latest Freelance Projects */}
      <section className="space-y-3">
        <SectionHeader
          title="Latest Freelance Projects"
          subtitle="Direct client projects, company contracts, and agency opportunities (marketplaces hidden by default)"
          href="/freelance"
        />
        {freelanceLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {Array.from({ length: 2 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : latestFreelanceProjects.length === 0 ? (
          <Card className="p-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-500">
              No direct developer contracts found in the current live API batch. Explore direct contract portals on the Freelance Projects page.
            </p>
            <Link href="/freelance">
              <Button variant="outline" size="sm">
                Explore Freelance Projects
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {latestFreelanceProjects.map((project) => (
              <FreelanceCard key={project.id} project={project} />
            ))}
          </div>
        )}
      </section>

      {/* 4. Ahmedabad & Gandhinagar Opportunities */}
      <section className="space-y-3">
        <SectionHeader
          title="Ahmedabad & Gandhinagar Opportunities"
          subtitle="On-site & hybrid developer roles across Ahmedabad, Gandhinagar, GIFT City, Surat, Vadodara & Rajkot"
          href="/jobs/onsite"
        />
        {jobsLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : ahmedabadGandhinagarJobs.length === 0 ? (
          <Card className="p-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <Building2 className="h-4 w-4 text-[#1D4ED8]" />
              <span>
                Open On-Site Jobs to browse verified Gujarat company career portals and city-specific opportunities.
              </span>
            </div>
            <Link href="/jobs/onsite">
              <Button size="sm">Browse Gujarat Jobs</Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {ahmedabadGandhinagarJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* 5. Latest React & Next.js Jobs */}
      <section className="space-y-3">
        <SectionHeader
          title="Latest React & Next.js Jobs"
          subtitle="Frontend, React.js, and Next.js engineering openings"
          href="/jobs/category/nextjs"
        />
        {jobsLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : reactNextJobs.length === 0 ? (
          <Card className="p-6 text-sm text-slate-500">
            No React or Next.js jobs found in the current batch.
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {reactNextJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>

      {/* 6. Latest PHP & Laravel Jobs */}
      <section className="space-y-3">
        <SectionHeader
          title="Latest PHP & Laravel Jobs"
          subtitle="Dedicated PHP, Laravel, and backend web opportunities"
          href="/php-laravel?tab=php-jobs"
        />
        {jobsLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : phpLaravelJobs.length === 0 ? (
          <Card className="p-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
              <Server className="h-4 w-4 text-[#1D4ED8]" />
              <span>
                Open the PHP &amp; Laravel hub for active jobs and direct Gujarat company career portals.
              </span>
            </div>
            <Link href="/php-laravel?tab=php-jobs">
              <Button variant="outline" size="sm">
                Open PHP &amp; Laravel Hub
              </Button>
            </Link>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
            {phpLaravelJobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
