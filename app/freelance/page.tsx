"use client";

import React, { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Briefcase, ExternalLink, RefreshCw, Search } from "lucide-react";
import { FreelanceProject } from "@/types/job";
import { formatRelativeDate } from "@/lib/utils";
import { FreelanceCard } from "@/components/freelance-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

interface FreelanceApiResponse {
  projects: FreelanceProject[];
  total: number;
  lastSyncedAt: string;
  includeMarketplace: boolean;
  directPortals: Array<{
    id: string;
    name: string;
    description: string;
    searchUrl: string;
  }>;
  marketplacePortals: Array<{
    id: string;
    name: string;
    apiStatus: string;
    description: string;
    searchUrl: string;
  }>;
}

const PROJECT_TYPES = [
  { id: "all", label: "All Direct & Agency" },
  { id: "Company Contract", label: "Company Contract" },
  { id: "Direct Client Project", label: "Direct Client Project" },
  { id: "Agency Project", label: "Agency Project" },
];

export default function FreelancePage() {
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [tech, setTech] = useState("all");
  const [budgetType, setBudgetType] = useState("all");
  const [minBudget, setMinBudget] = useState("");
  const [includeMarketplace, setIncludeMarketplace] = useState(false);

  const { data, isLoading, isFetching, refetch } = useQuery<FreelanceApiResponse>({
    queryKey: [
      "freelance",
      submittedQuery,
      category,
      tech,
      budgetType,
      minBudget,
      includeMarketplace,
    ],
    queryFn: async () => {
      const sp = new URLSearchParams({
        category,
        tech,
        budgetType,
        includeMarketplace: String(includeMarketplace),
      });
      if (submittedQuery.trim()) sp.set("q", submittedQuery.trim());
      if (minBudget.trim()) sp.set("minBudget", minBudget.trim());
      const res = await fetch(`/api/freelance?${sp.toString()}`);
      if (!res.ok) throw new Error("Failed to load freelance projects");
      return res.json();
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query.trim());
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <Badge variant="default">Highest Priority</Badge>
            <Badge variant="outline">Marketplaces Hidden by Default</Badge>
          </div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            Direct Freelance Projects &amp; Company Contracts
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Focused on direct company contracts, software/web agency projects, and direct client work — excluding Upwork, Fiverr &amp; Freelancer bidding clutter by default.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {data?.lastSyncedAt && (
            <Badge variant="outline">
              Last Updated: {formatRelativeDate(data.lastSyncedAt)}
            </Badge>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => refetch()}
            loading={isFetching}
          >
            <RefreshCw className="h-3.5 w-3.5" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Category Differentiation Tabs */}
      <div className="flex flex-wrap items-center gap-2">
        {PROJECT_TYPES.map((pt) => (
          <Button
            key={pt.id}
            size="sm"
            variant={category === pt.id ? "default" : "outline"}
            onClick={() => setCategory(pt.id)}
          >
            {pt.label}
          </Button>
        ))}
        {includeMarketplace && (
          <Button
            size="sm"
            variant={category === "Freelance Marketplace" ? "default" : "outline"}
            onClick={() => setCategory("Freelance Marketplace")}
          >
            Freelance Marketplace
          </Button>
        )}
      </div>

      {/* Smart Filters */}
      <Card className="p-4 space-y-3">
        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search React, Next.js, Laravel jobs or companies..."
              className="pl-9"
            />
          </div>

          <div className="md:col-span-2">
            <Select
              aria-label="Technology Stack"
              value={tech}
              onChange={(e) => setTech(e.target.value)}
            >
              <option value="all">All Stacks</option>
              <option value="react">React.js</option>
              <option value="nextjs">Next.js</option>
              <option value="frontend">Frontend</option>
              <option value="web">Web / E-commerce</option>
              <option value="php">PHP</option>
              <option value="laravel">Laravel</option>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Select
              aria-label="Project Type"
              value={budgetType}
              onChange={(e) => setBudgetType(e.target.value)}
            >
              <option value="all">All Budget Types</option>
              <option value="Contract">Company Contract</option>
              <option value="Fixed">Fixed Price</option>
              <option value="Hourly">Hourly</option>
            </Select>
          </div>

          <div className="md:col-span-2">
            <Input
              type="number"
              value={minBudget}
              onChange={(e) => setMinBudget(e.target.value)}
              placeholder="Min budget"
            />
          </div>

          <div className="md:col-span-1 flex justify-end">
            <Button type="submit" className="w-full" disabled={isFetching}>
              Filter
            </Button>
          </div>
        </form>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-xs dark:border-slate-800">
          <div className="flex flex-wrap gap-1.5">
            {["React", "Next.js", "Admin Dashboard", "E-commerce", "Laravel", "PHP", "API Integration"].map(
              (tag) => (
                <button
                  key={tag}
                  type="button"
                  onClick={() => {
                    setQuery(tag);
                    setSubmittedQuery(tag);
                  }}
                  className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-600 hover:border-blue-300 hover:text-[#1D4ED8] cursor-pointer dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                >
                  {tag}
                </button>
              )
            )}
          </div>

          <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={includeMarketplace}
              onChange={(e) => {
                const next = e.target.checked;
                setIncludeMarketplace(next);
                if (!next && category === "Freelance Marketplace") {
                  setCategory("all");
                }
              }}
              className="rounded border-slate-300 text-[#1D4ED8]"
            />
            Show Freelance Marketplaces (Upwork / Fiverr / Freelancer)
          </label>
        </div>
      </Card>

      {/* Projects List */}
      <section className="space-y-3">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            Showing{" "}
            <strong className="text-slate-900 dark:text-white">
              {data?.total ?? 0}
            </strong>{" "}
            verified opportunities
          </span>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {Array.from({ length: 4 }).map((_, i) => (
              <Skeleton key={i} className="h-52 rounded-xl" />
            ))}
          </div>
        ) : !data?.projects.length ? (
          <Card className="p-8 text-center space-y-2">
            <Briefcase className="mx-auto h-7 w-7 text-slate-400" />
            <h2 className="text-base font-semibold text-slate-900 dark:text-white">
              No direct contracts matched your current filter
            </h2>
            <p className="text-sm text-slate-500">
              Try clearing the search query or switching to All Direct &amp; Agency projects.
            </p>
          </Card>
        ) : (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {data.projects.map((p) => (
              <FreelanceCard key={p.id} project={p} />
            ))}
          </div>
        )}
      </section>

      {/* Direct & Startup Contract Boards */}
      <Card className="p-5 space-y-3">
        <div>
          <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
            Direct Company &amp; Startup Contract Sources
          </h2>
          <p className="text-xs text-slate-500">
            Official contract &amp; independent engineering searches without public bidding fees.
          </p>
        </div>
        <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
          {(data?.directPortals ?? []).map((plat) => (
            <div
              key={plat.id}
              className="flex flex-col justify-between rounded-lg border border-slate-200 p-3.5 dark:border-slate-800"
            >
              <div>
                <div className="text-sm font-semibold text-slate-900 dark:text-white">
                  {plat.name}
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  {plat.description}
                </p>
              </div>
              <a
                href={plat.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-block"
              >
                <Button variant="outline" size="sm" className="w-full">
                  Explore Contracts
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </a>
            </div>
          ))}
        </div>
      </Card>

      {/* Optional Marketplace Search Links (Only shown when toggled ON) */}
      {includeMarketplace && (data?.marketplacePortals?.length ?? 0) > 0 && (
        <Card className="p-5 space-y-3">
          <div>
            <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
              Freelance Marketplaces (Opted-In)
            </h2>
            <p className="text-xs text-slate-500">
              Public bidding marketplaces shown because you enabled marketplace visibility.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {data!.marketplacePortals.map((plat) => (
              <a
                key={plat.id}
                href={plat.searchUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm">
                  {plat.name}
                  <ExternalLink className="h-3.5 w-3.5" />
                </Button>
              </a>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
