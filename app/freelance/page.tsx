"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Clock, Code2, ExternalLink, Search, Users } from "lucide-react";
import { FreelanceProject } from "@/types/job";
import { formatRelativeDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

const FREELANCE_SKILLS = [
  "React.js",
  "Next.js",
  "Frontend Development",
  "JavaScript",
  "TypeScript",
  "Tailwind CSS",
  "Landing Page",
  "API Integration",
  "Dashboard",
  "SaaS",
];

interface FreelanceApiResponse {
  projects: FreelanceProject[];
  total: number;
  lastSyncedAt: string;
  externalPlatforms: Array<{
    id: string;
    name: string;
    apiStatus: string;
    description: string;
    searchUrl: string;
  }>;
}

export default function FreelancePage() {
  const [query, setQuery] = useState("react nextjs frontend");
  const [submittedQuery, setSubmittedQuery] = useState("react nextjs frontend");
  const [budgetType, setBudgetType] = useState("all");
  const [minBudget, setMinBudget] = useState("");

  const { data, isLoading, isFetching } = useQuery<FreelanceApiResponse>({
    queryKey: ["freelance", submittedQuery, budgetType, minBudget],
    queryFn: async () => {
      const sp = new URLSearchParams({
        q: submittedQuery,
        budgetType,
      });
      if (minBudget.trim()) sp.set("minBudget", minBudget.trim());
      const res = await fetch(`/api/freelance?${sp.toString()}`);
      if (!res.ok) throw new Error("Failed to load freelance projects");
      return res.json();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query.trim() || "react nextjs frontend");
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Freelance Project Finder
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Live active projects from Freelancer.com public API + verified external search links for platforms without unauthenticated public APIs.
        </p>
      </div>

      {/* Search & Filters */}
      <Card className="p-4 space-y-3">
        <form onSubmit={handleSubmit} className="flex flex-wrap gap-2">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search React, Next.js, Tailwind CSS, Dashboard, Bug Fixing..."
              className="pl-9"
            />
          </div>
          <Select
            value={budgetType}
            onChange={(e) => setBudgetType(e.target.value)}
            className="w-36"
          >
            <option value="all">All Budgets</option>
            <option value="Fixed">Fixed Price</option>
            <option value="Hourly">Hourly</option>
          </Select>
          <Input
            type="number"
            value={minBudget}
            onChange={(e) => setMinBudget(e.target.value)}
            placeholder="Min budget"
            className="w-32"
          />
          <Button type="submit" disabled={isFetching}>
            Search Projects
          </Button>
        </form>

        <div className="flex flex-wrap gap-1.5">
          {FREELANCE_SKILLS.map((sk) => (
            <button
              key={sk}
              type="button"
              onClick={() => {
                setQuery(sk);
                setSubmittedQuery(sk);
              }}
              className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700 hover:bg-[#FFF7ED] hover:text-orange-800 cursor-pointer dark:bg-slate-800 dark:text-slate-300"
            >
              {sk}
            </button>
          ))}
        </div>
      </Card>

      {/* Live Projects */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Live Projects (Freelancer.com Public API)
          </h2>
          <Badge variant="success">{data?.total ?? 0} Active</Badge>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-44 rounded-xl" />
            ))}
          </div>
        ) : !data?.projects.length ? (
          <Card className="p-8 text-center text-sm text-slate-500">
            No live projects matched your query on Freelancer.com. Try another keyword or use the verified marketplace links below.
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {data.projects.map((p) => (
              <Card key={p.id} className="flex flex-col justify-between p-5">
                <div>
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/freelance/${encodeURIComponent(p.id)}`}
                      className="text-base font-semibold text-slate-900 hover:text-orange-600 dark:text-slate-100"
                    >
                      {p.title}
                    </Link>
                    <Badge variant="purple">{p.budgetType}</Badge>
                  </div>

                  <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                    {p.description}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {p.skills.slice(0, 6).map((s) => (
                      <span
                        key={s}
                        className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800">
                  <div className="flex flex-wrap items-center gap-3">
                    {p.budgetMin != null && (
                      <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                        {p.budgetMin}–{p.budgetMax} {p.currency}
                      </span>
                    )}
                    {p.bidCount != null && (
                      <span className="inline-flex items-center gap-1">
                        <Users className="h-3.5 w-3.5" />
                        {p.bidCount} bids
                      </span>
                    )}
                    <span className="inline-flex items-center gap-1">
                      <Clock className="h-3.5 w-3.5" />
                      {formatRelativeDate(p.postedAt)}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Link href={`/freelance/${encodeURIComponent(p.id)}`}>
                      <Button variant="outline" size="sm">
                        Details
                      </Button>
                    </Link>
                    <a
                      href={p.applyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button size="sm">
                        Submit Proposal
                        <ExternalLink className="h-3.5 w-3.5" />
                      </Button>
                    </a>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* External Freelance Platforms (Verified Search Links) */}
      <section className="space-y-3">
        <div>
          <h2 className="text-lg font-bold text-slate-900 dark:text-white">
            Other Freelance Marketplaces (Verified Search Links)
          </h2>
          <p className="text-xs text-slate-500">
            These platforms do not offer unauthenticated public project APIs, so we generate direct search links pre-filled with your current skills query.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {(data?.externalPlatforms ?? []).map((plat) => (
            <Card key={plat.id} className="flex flex-col justify-between p-4">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-900 dark:text-white">
                    <Code2 className="h-4 w-4 text-orange-600" />
                    {plat.name}
                  </span>
                  <Badge variant="outline">External Search</Badge>
                </div>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400">
                  {plat.description}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">
                  {plat.apiStatus}
                </p>
              </div>
              <div className="mt-3">
                <a
                  href={plat.searchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="sm" className="w-full">
                    Search &ldquo;{submittedQuery}&rdquo; on {plat.name}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </Button>
                </a>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
