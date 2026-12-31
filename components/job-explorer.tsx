"use client";

import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ApiSourceStatus, DeveloperCategory, UnifiedJob } from "@/types/job";
import { INDIAN_JOB_PORTALS } from "@/lib/job-sources/india/portals";
import { INDIA_STATES } from "@/lib/locations";
import { formatRelativeDate } from "@/lib/utils";
import { JobCard } from "./job-card";
import { useAppStore } from "./providers";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Select } from "./ui/select";
import { Skeleton } from "./ui/skeleton";

export interface JobExplorerProps {
  title: string;
  subtitle: string;
  initialQuery?: string;
  fixedCategory?: DeveloperCategory;
  fixedCountry?: string;
  fixedState?: string;
  fixedCity?: string;
  fixedRemoteOnly?: boolean;
  fixedOnsiteOnly?: boolean;
  showLocationFilter?: boolean;
  showGujaratCities?: boolean;
  showPortalLinks?: boolean;
}

interface JobsApiResponse {
  jobs: UnifiedJob[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  lastSyncedAt: string;
  sources: ApiSourceStatus[];
  stats?: {
    availableSources?: string[];
  };
}

const GUJARAT_PRIORITY_CITIES = [
  "Ahmedabad",
  "Gandhinagar",
  "GIFT City",
  "Surat",
  "Vadodara",
  "Rajkot",
];

export function JobExplorer({
  title,
  subtitle,
  initialQuery = "",
  fixedCategory,
  fixedCountry,
  fixedState,
  fixedCity,
  fixedRemoteOnly = false,
  fixedOnsiteOnly = false,
  showLocationFilter = true,
  showGujaratCities = false,
  showPortalLinks = true,
}: JobExplorerProps) {
  const { recordSearch, showToast } = useAppStore();

  const [searchInput, setSearchInput] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [category, setCategory] = useState<string>(fixedCategory || "all");
  const [stateFilter, setStateFilter] = useState(fixedState || "all");
  const [cityFilter, setCityFilter] = useState(fixedCity || "all");
  const [workMode, setWorkMode] = useState(
    fixedRemoteOnly ? "Remote" : fixedOnsiteOnly ? "On-site" : "all"
  );
  const [jobType, setJobType] = useState("all");
  const [experience, setExperience] = useState("all");
  const [salaryRange, setSalaryRange] = useState("all");
  const [datePosted, setDatePosted] = useState("all");
  const [tech, setTech] = useState("");
  const [company, setCompany] = useState("");
  const [sourceFilter, setSourceFilter] = useState("all");
  const [indiaEligibleOnly, setIndiaEligibleOnly] = useState(false);
  const [sort, setSort] = useState("priority");
  const [page, setPage] = useState(1);
  const [showMoreFilters, setShowMoreFilters] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(searchInput);
      if (searchInput.trim()) recordSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput, recordSearch]);

  const effectiveCategory = fixedCategory || category;
  const effectiveState = stateFilter;
  const effectiveCity = cityFilter;

  const queryParams = new URLSearchParams({
    page: String(page),
    limit: "18",
    sort,
    datePosted,
  });

  if (debouncedQuery.trim()) queryParams.set("q", debouncedQuery.trim());
  if (effectiveCategory !== "all") queryParams.set("category", effectiveCategory);
  if (fixedCountry && fixedCountry !== "all") queryParams.set("country", fixedCountry);
  if (effectiveState !== "all") queryParams.set("state", effectiveState);
  if (effectiveCity !== "all") queryParams.set("city", effectiveCity);
  if (workMode !== "all" && !fixedRemoteOnly && !fixedOnsiteOnly) {
    queryParams.set("workMode", workMode);
  }
  if (jobType !== "all") queryParams.set("jobType", jobType);
  if (experience !== "all") queryParams.set("experience", experience);
  if (salaryRange !== "all") queryParams.set("salaryRange", salaryRange);
  if (tech.trim()) queryParams.set("tech", tech.trim());
  if (company.trim()) queryParams.set("company", company.trim());
  if (sourceFilter !== "all") queryParams.set("source", sourceFilter);
  if (indiaEligibleOnly) queryParams.set("indiaEligibleOnly", "true");
  if (fixedRemoteOnly) queryParams.set("remoteOnly", "true");
  if (fixedOnsiteOnly) queryParams.set("onsiteOnly", "true");

  const { data, isLoading, isFetching, error, refetch } = useQuery<JobsApiResponse>({
    queryKey: ["jobs", queryParams.toString()],
    queryFn: async () => {
      const res = await fetch(`/api/jobs?${queryParams.toString()}`);
      if (!res.ok) throw new Error("Failed to load opportunities");
      return res.json();
    },
  });

  const resetFilters = () => {
    setSearchInput("");
    setDebouncedQuery("");
    if (!fixedCategory) setCategory("all");
    setStateFilter(fixedState || "all");
    setCityFilter(fixedCity || "all");
    setWorkMode(fixedRemoteOnly ? "Remote" : fixedOnsiteOnly ? "On-site" : "all");
    setJobType("all");
    setExperience("all");
    setSalaryRange("all");
    setDatePosted("all");
    setTech("");
    setCompany("");
    setSourceFilter("all");
    setIndiaEligibleOnly(false);
    setSort("priority");
    setPage(1);
    showToast("Filters reset", "info", "filter-reset");
  };

  const selectedStateObj = INDIA_STATES.find(
    (s) => s.name.toLowerCase() === effectiveState.toLowerCase()
  );

  const cityOptions = showGujaratCities
    ? Array.from(
        new Set([
          ...GUJARAT_PRIORITY_CITIES,
          ...(INDIA_STATES.find((s) => s.slug === "gujarat")?.cities || []),
        ])
      )
    : selectedStateObj?.cities || GUJARAT_PRIORITY_CITIES;

  const portalQueryTerm =
    [
      debouncedQuery.trim(),
      effectiveCategory !== "all" ? `${effectiveCategory} developer` : "",
      tech.trim(),
    ]
      .filter(Boolean)
      .join(" ") || "React Next.js Frontend Developer";

  const portalLocationLabel = [
    effectiveCity !== "all" ? effectiveCity : "",
    effectiveState !== "all" ? effectiveState : "",
    fixedRemoteOnly ? "Remote" : "India",
  ]
    .filter(Boolean)
    .join(", ");

  const externalPortals = INDIAN_JOB_PORTALS.filter((p) =>
    ["linkedin-india", "indeed-india", "glassdoor-india", "wellfound-india", "naukri", "instahyre", "cutshort"].includes(
      p.id
    )
  );

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            {title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {subtitle}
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

      {/* Smart Filters */}
      <Card className="p-4 space-y-3">
        <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
          <div className="relative md:col-span-5">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search React, Next.js, Laravel jobs or companies..."
              className="pl-9"
            />
          </div>

          {!fixedCategory && (
            <div className="md:col-span-2">
              <Select
                aria-label="Job Role"
                value={category}
                onChange={(e) => {
                  setCategory(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">All Roles</option>
                <option value="react">React Developer</option>
                <option value="frontend">Frontend Developer</option>
                <option value="nextjs">Next.js Developer</option>
                <option value="web">Web Developer</option>
                <option value="php">PHP Developer</option>
                <option value="laravel">Laravel Developer</option>
                <option value="fullstack">Full Stack Developer</option>
              </Select>
            </div>
          )}

          {showLocationFilter && (
            <div className="md:col-span-2">
              <Select
                aria-label="City"
                value={cityFilter}
                onChange={(e) => {
                  setCityFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">
                  {effectiveState !== "all" ? `All ${effectiveState} Cities` : "All Cities"}
                </option>
                {cityOptions.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            </div>
          )}

          {!fixedRemoteOnly && !fixedOnsiteOnly && (
            <div className="md:col-span-2">
              <Select
                aria-label="Work Mode"
                value={workMode}
                onChange={(e) => {
                  setWorkMode(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">Remote / Hybrid / On-site</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="On-site">On-site</option>
              </Select>
            </div>
          )}

          <div className="md:col-span-2">
            <Select
              aria-label="Source"
              value={sourceFilter}
              onChange={(e) => {
                setSourceFilter(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">All Sources</option>
              {(data?.stats?.availableSources ?? []).map((src) => (
                <option key={src} value={src}>
                  {src}
                </option>
              ))}
            </Select>
          </div>

          <div className="flex items-center gap-2 md:col-span-3 lg:col-span-2 justify-end">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setShowMoreFilters((s) => !s)}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              {showMoreFilters ? "Less" : "Filters"}
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={resetFilters}
              title="Reset filters"
            >
              <X className="h-3.5 w-3.5" />
              Reset
            </Button>
          </div>
        </div>

        {showMoreFilters && (
          <div className="grid grid-cols-1 gap-2.5 border-t border-slate-100 pt-3 sm:grid-cols-2 lg:grid-cols-6 dark:border-slate-800">
            {showLocationFilter && (
              <Select
                aria-label="State"
                value={stateFilter}
                onChange={(e) => {
                  setStateFilter(e.target.value);
                  setCityFilter("all");
                  setPage(1);
                }}
              >
                <option value="all">All States / Regions</option>
                {INDIA_STATES.map((s) => (
                  <option key={s.slug} value={s.name}>
                    {s.name}
                  </option>
                ))}
              </Select>
            )}

            <Select
              aria-label="Employment Type"
              value={jobType}
              onChange={(e) => {
                setJobType(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">All Job Types</option>
              <option value="Full-time">Full-time</option>
              <option value="Part-time">Part-time</option>
              <option value="Contract">Contract</option>
              <option value="Freelance">Freelance</option>
            </Select>

            <Select
              aria-label="Experience Level"
              value={experience}
              onChange={(e) => {
                setExperience(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">All Experience</option>
              <option value="Junior">Junior / Entry</option>
              <option value="Mid">Mid-Level</option>
              <option value="Senior">Senior</option>
              <option value="Internship">Internship</option>
            </Select>

            <Select
              aria-label="Salary Range"
              value={salaryRange}
              onChange={(e) => {
                setSalaryRange(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">Any Salary</option>
              <option value="disclosed">Salary Disclosed</option>
              <option value="entry">Entry Range</option>
              <option value="mid">Mid Range</option>
              <option value="senior">Senior Range</option>
            </Select>

            <Select
              aria-label="Posted Date"
              value={datePosted}
              onChange={(e) => {
                setDatePosted(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">Any Posted Date</option>
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </Select>

            <Input
              aria-label="Technology Stack"
              value={tech}
              onChange={(e) => {
                setTech(e.target.value);
                setPage(1);
              }}
              placeholder="Tech (e.g. TypeScript)"
            />

            <Input
              aria-label="Company"
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
                setPage(1);
              }}
              placeholder="Filter by company..."
            />

            <Select
              aria-label="Sort"
              value={sort}
              onChange={(e) => {
                setSort(e.target.value);
                setPage(1);
              }}
            >
              <option value="priority">Recommended Priority</option>
              <option value="latest">Newest First</option>
              <option value="salary_high">Highest Salary</option>
            </Select>

            {fixedRemoteOnly && (
              <label className="inline-flex items-center gap-2 text-xs font-medium text-slate-700 dark:text-slate-300 cursor-pointer col-span-full pt-1">
                <input
                  type="checkbox"
                  checked={indiaEligibleOnly}
                  onChange={(e) => {
                    setIndiaEligibleOnly(e.target.checked);
                    setPage(1);
                  }}
                  className="rounded border-slate-300 text-[#1D4ED8]"
                />
                Only show Worldwide / India-eligible remote roles (exclude US/EU-only)
              </label>
            )}
          </div>
        )}
      </Card>

      {/* Results Header */}
      <div className="flex items-center justify-between text-xs text-slate-500">
        <span>
          Showing{" "}
          <strong className="text-slate-900 dark:text-slate-100">
            {data?.jobs.length ?? 0}
          </strong>{" "}
          of{" "}
          <strong className="text-slate-900 dark:text-slate-100">
            {data?.total ?? 0}
          </strong>{" "}
          verified active opportunities
        </span>
        {data && data.totalPages > 1 && (
          <span>
            Page {data.page} of {data.totalPages}
          </span>
        )}
      </div>

      {/* Results Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-56 rounded-xl" />
          ))}
        </div>
      ) : error ? (
        <Card className="p-8 text-center space-y-3">
          <p className="text-sm font-medium text-red-600">
            Could not load opportunities right now.
          </p>
          <Button variant="outline" size="sm" onClick={() => refetch()}>
            Try Again
          </Button>
        </Card>
      ) : !data?.jobs.length ? (
        <Card className="p-8 text-center space-y-3">
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            No live API listings matched these exact filters
          </h2>
          <p className="text-sm text-slate-500 max-w-lg mx-auto">
            Try resetting filters or check the verified external job boards below for{" "}
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {portalQueryTerm}
            </span>{" "}
            in{" "}
            <span className="font-medium text-slate-700 dark:text-slate-300">
              {portalLocationLabel}
            </span>
            .
          </p>
          <Button variant="outline" size="sm" onClick={resetFilters}>
            Clear Filters
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.jobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      )}

      {/* Pagination */}
      {data && data.totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <Button
            variant="outline"
            size="sm"
            disabled={page <= 1}
            onClick={() => setPage((p) => Math.max(1, p - 1))}
          >
            <ChevronLeft className="h-4 w-4" />
            Previous
          </Button>
          <span className="px-3 text-xs font-medium text-slate-600 dark:text-slate-400">
            Page {data.page} / {data.totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={page >= data.totalPages}
            onClick={() => setPage((p) => Math.min(data.totalPages, p + 1))}
          >
            Next
            <ChevronRight className="h-4 w-4" />
          </Button>
        </div>
      )}

      {/* Verified Job Board Search Links */}
      {showPortalLinks && (
        <Card className="p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-sm font-semibold text-slate-900 dark:text-white">
                Search Verified Job Portals Directly
              </h2>
              <p className="text-xs text-slate-500">
                Direct links to official job search pages for{" "}
                <span className="font-medium">{portalQueryTerm}</span> ({portalLocationLabel}).
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {externalPortals.map((portal) => (
              <a
                key={portal.id}
                href={portal.buildSearchUrl(portalQueryTerm, portalLocationLabel)}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" size="sm">
                  {portal.name}
                  <ExternalLink className="h-3 w-3 text-slate-400" />
                </Button>
              </a>
            ))}
          </div>
        </Card>
      )}
    </div>
  );
}
