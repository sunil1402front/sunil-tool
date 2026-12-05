"use client";

import React, { useEffect, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Filter,
  Globe,
  MapPin,
  RefreshCw,
  Search,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { ApiSourceStatus, UnifiedJob } from "@/types/job";
import { COMPANY_DIRECTORY } from "@/lib/companies";
import { INDIAN_JOB_PORTALS } from "@/lib/job-sources/india/portals";
import { setCookie } from "@/lib/client-storage";
import {
  INDIA_STATES,
  INTERNATIONAL_COUNTRIES,
  PRIMARY_JOB_KEYWORDS,
} from "@/lib/locations";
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
  fixedCountry?: string;
  fixedState?: string;
  fixedCity?: string;
  fixedRemoteOnly?: boolean;
  fixedWorldwideRemote?: boolean;
  showCountryFilter?: boolean;
  showIndiaLocationFilters?: boolean;
}

interface JobsApiResponse {
  jobs: UnifiedJob[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
  lastSyncedAt: string;
  sources: ApiSourceStatus[];
}

export function JobExplorer({
  title,
  subtitle,
  initialQuery = "",
  fixedCountry,
  fixedState,
  fixedCity,
  fixedRemoteOnly = false,
  fixedWorldwideRemote = false,
  showCountryFilter = true,
  showIndiaLocationFilters = false,
}: JobExplorerProps) {
  const { checkAlertsAgainstJobs, recordSearch, showToast } = useAppStore();

  const [searchInput, setSearchInput] = useState(initialQuery);
  const [debouncedQuery, setDebouncedQuery] = useState(initialQuery);
  const [selectedKeywords, setSelectedKeywords] = useState<string[]>([]);
  const [tech, setTech] = useState("");
  const [country, setCountry] = useState(fixedCountry || "all");
  const [stateFilter, setStateFilter] = useState(fixedState || "all");
  const [cityFilter, setCityFilter] = useState(fixedCity || "all");
  const [workMode, setWorkMode] = useState("all");
  const [jobType, setJobType] = useState("all");
  const [experience, setExperience] = useState("all");
  const [company, setCompany] = useState("");
  const [source, setSource] = useState("all");
  const [currency, setCurrency] = useState("all");
  const [salaryMin, setSalaryMin] = useState("");
  const [datePosted, setDatePosted] = useState("all");
  const [visaOnly, setVisaOnly] = useState(false);
  const [directOnly, setDirectOnly] = useState(false);
  const [worldwideOnly, setWorldwideOnly] = useState(fixedWorldwideRemote);
  const [sort, setSort] = useState("latest");
  const [page, setPage] = useState(1);
  const [showFilters, setShowFilters] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setDebouncedQuery(searchInput);
      if (searchInput.trim()) recordSearch(searchInput.trim());
      setPage(1);
    }, 300);
    return () => clearTimeout(t);
  }, [searchInput, recordSearch]);

  useEffect(() => {
    const activeState = fixedState || stateFilter;
    const activeCity = fixedCity || cityFilter;
    if (activeState && activeState !== "all") {
      setCookie("devjobs_last_state", activeState);
    }
    if (activeCity && activeCity !== "all") {
      setCookie("devjobs_last_city", activeCity);
    }
  }, [fixedState, stateFilter, fixedCity, cityFilter]);

  const queryParams = new URLSearchParams({
    page: String(page),
    limit: "18",
    sort,
    datePosted,
  });
  if (debouncedQuery.trim()) queryParams.set("q", debouncedQuery.trim());
  if (selectedKeywords.length > 0)
    queryParams.set("keywords", selectedKeywords.join(","));
  if (tech.trim()) queryParams.set("tech", tech.trim());
  if ((fixedCountry || country) !== "all")
    queryParams.set("country", fixedCountry || country);
  if ((fixedState || stateFilter) !== "all")
    queryParams.set("state", fixedState || stateFilter);
  if ((fixedCity || cityFilter) !== "all")
    queryParams.set("city", fixedCity || cityFilter);
  if (workMode !== "all") queryParams.set("workMode", workMode);
  if (jobType !== "all") queryParams.set("jobType", jobType);
  if (experience !== "all") queryParams.set("experience", experience);
  if (company.trim()) queryParams.set("company", company.trim());
  if (source !== "all") queryParams.set("source", source);
  if (currency !== "all") queryParams.set("currency", currency);
  if (salaryMin.trim()) queryParams.set("salaryMin", salaryMin.trim());
  if (fixedRemoteOnly) queryParams.set("remoteOnly", "true");
  if (worldwideOnly) queryParams.set("worldwideRemote", "true");
  if (visaOnly) queryParams.set("visaSponsorship", "true");
  if (directOnly) queryParams.set("directCompany", "true");

  const { data, isLoading, isFetching, refetch } = useQuery<JobsApiResponse>({
    queryKey: ["jobs", queryParams.toString()],
    queryFn: async () => {
      const res = await fetch(`/api/jobs?${queryParams.toString()}`);
      if (!res.ok) throw new Error("Failed to load jobs");
      return res.json();
    },
  });

  useEffect(() => {
    if (data?.jobs?.length) {
      checkAlertsAgainstJobs(data.jobs);
    }
  }, [data?.jobs, checkAlertsAgainstJobs]);

  const toggleKeyword = (kw: string) => {
    setSelectedKeywords((prev) =>
      prev.includes(kw) ? prev.filter((k) => k !== kw) : [...prev, kw]
    );
    setPage(1);
  };

  const resetFilters = () => {
    setSearchInput("");
    setDebouncedQuery("");
    setSelectedKeywords([]);
    setTech("");
    if (!fixedCountry) setCountry("all");
    if (!fixedState) setStateFilter("all");
    if (!fixedCity) setCityFilter("all");
    setWorkMode("all");
    setJobType("all");
    setExperience("all");
    setCompany("");
    setSource("all");
    setCurrency("all");
    setSalaryMin("");
    setDatePosted("all");
    setVisaOnly(false);
    setDirectOnly(false);
    setWorldwideOnly(fixedWorldwideRemote);
    setSort("latest");
    setPage(1);
    showToast("✨ Filters reset.", "info", "filter-reset");
  };

  const selectedStateObj = INDIA_STATES.find(
    (s) => s.name.toLowerCase() === (fixedState || stateFilter).toLowerCase()
  );

  const activeStateVal = fixedState || stateFilter;
  const activeCityVal = fixedCity || cityFilter;
  const activeCountryVal = fixedCountry || country;
  const effectiveSearchTerm = [
    debouncedQuery.trim(),
    ...selectedKeywords,
    tech.trim(),
  ]
    .filter(Boolean)
    .join(" ") || "React Next.js Frontend Developer";

  const effectiveLocationLabel = [
    activeCityVal !== "all" ? activeCityVal : "",
    activeStateVal !== "all" ? activeStateVal : "",
    activeCountryVal !== "all" ? activeCountryVal : "India",
  ]
    .filter(Boolean)
    .join(", ");

  const matchingCompanies = React.useMemo(() => {
    const terms = [debouncedQuery, tech, ...selectedKeywords]
      .join(" ")
      .toLowerCase()
      .split(/[\s,]+/)
      .filter((t) => t.length > 1 && t !== "developer" && t !== "engineer" && t !== "jobs");

    return COMPANY_DIRECTORY.filter((c) => {
      const locHay = `${c.headquarters} ${c.indiaHubs.join(" ")}`.toLowerCase();
      if (activeCityVal !== "all" && !locHay.includes(activeCityVal.toLowerCase())) {
        return false;
      }
      if (activeStateVal !== "all") {
        const stCities = (selectedStateObj?.cities || []).map((x) => x.toLowerCase());
        const matchesState =
          locHay.includes(activeStateVal.toLowerCase()) ||
          stCities.some((ct) => locHay.includes(ct)) ||
          (activeStateVal.toLowerCase() === "gujarat" && c.isGujaratBased);
        if (!matchesState) return false;
      }
      if (terms.length > 0) {
        const compHay = `${c.name} ${c.industry} ${c.description} ${c.techStack.join(" ")}`.toLowerCase();
        return terms.some((t) => compHay.includes(t));
      }
      return true;
    }).slice(0, 12);
  }, [debouncedQuery, tech, selectedKeywords, activeCityVal, activeStateVal, selectedStateObj]);

  const googleJobsUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `${effectiveSearchTerm} jobs in ${effectiveLocationLabel}`
  )}&ibp=htl;jobs`;

  const googleOfficialCareersUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `(inurl:career OR inurl:careers OR inurl:jobs) "${effectiveSearchTerm}" "${
      activeCityVal !== "all"
        ? activeCityVal
        : activeStateVal !== "all"
        ? activeStateVal
        : "India"
    }"`
  )}`;

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            {title}
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {subtitle}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {data?.lastSyncedAt && (
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Synced {formatRelativeDate(data.lastSyncedAt)}
            </span>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={() => setShowFilters((s) => !s)}
          >
            <SlidersHorizontal className="h-4 w-4" />
            {showFilters ? "Hide Filters" : "Show Filters"}
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              refetch();
              showToast("✨ Filters applied successfully!", "success", "filter-apply");
            }}
            loading={isFetching}
          >
            {!isFetching && <RefreshCw className="h-4 w-4" />}
            Apply &amp; Refresh
          </Button>
        </div>
      </div>

      {/* Multi-keyword chips */}
      <Card className="p-4 space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative flex-1 min-w-[240px]">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search job title, company, skills (e.g. React, Next.js, Ahmedabad)..."
              className="pl-9"
            />
          </div>
          <Select
            value={sort}
            onChange={(e) => {
              setSort(e.target.value);
              setPage(1);
            }}
            className="w-44"
          >
            <option value="latest">Latest jobs</option>
            <option value="oldest">Oldest jobs</option>
            <option value="relevant">Most relevant</option>
            <option value="salary_high">Highest salary</option>
            <option value="salary_low">Lowest salary</option>
          </Select>
          <Button variant="ghost" size="sm" onClick={resetFilters}>
            <X className="h-3.5 w-3.5" />
            Reset
          </Button>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-medium text-slate-500">
            Quick roles:
          </span>
          {PRIMARY_JOB_KEYWORDS.map((kw) => {
            const active = selectedKeywords.includes(kw);
            return (
              <button
                key={kw}
                type="button"
                onClick={() => toggleKeyword(kw)}
                className={`rounded-full px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? "bg-amber-500 text-white shadow-2xs"
                    : "bg-[#FFF7ED] text-orange-900 border border-[#F3E8DD] hover:bg-orange-100 dark:bg-stone-800 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-stone-700"
                }`}
              >
                {kw}
              </button>
            );
          })}
        </div>

        {/* Advanced Filter Grid */}
        {showFilters && (
          <div className="grid grid-cols-1 gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 dark:border-slate-800">
            {showCountryFilter && !fixedCountry && (
              <Select
                value={country}
                onChange={(e) => {
                  setCountry(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">All Countries</option>
                <option value="India">India</option>
                {INTERNATIONAL_COUNTRIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            )}

            {(showIndiaLocationFilters || country === "India" || fixedCountry === "India") &&
              !fixedState && (
                <Select
                  value={stateFilter}
                  onChange={(e) => {
                    setStateFilter(e.target.value);
                    setCityFilter("all");
                    setPage(1);
                  }}
                >
                  <option value="all">All Indian States</option>
                  {INDIA_STATES.map((s) => (
                    <option key={s.slug} value={s.name}>
                      {s.name}
                    </option>
                  ))}
                </Select>
              )}

            {(showIndiaLocationFilters || selectedStateObj) && !fixedCity && (
              <Select
                value={cityFilter}
                onChange={(e) => {
                  setCityFilter(e.target.value);
                  setPage(1);
                }}
              >
                <option value="all">All Cities</option>
                {(selectedStateObj?.cities || [
                  "Ahmedabad",
                  "Gandhinagar",
                  "Surat",
                  "Vadodara",
                  "Bangalore",
                  "Mumbai",
                  "Pune",
                  "Hyderabad",
                  "Chennai",
                  "Noida",
                  "Gurugram",
                ]).map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </Select>
            )}

            <Select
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

            <Select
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
              <option value="Internship">Internship</option>
            </Select>

            <Select
              value={experience}
              onChange={(e) => {
                setExperience(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">All Experience Levels</option>
              <option value="Junior">Junior (0-2 yrs)</option>
              <option value="Mid-Level">Mid-Level (2-5 yrs)</option>
              <option value="Senior">Senior (5+ yrs)</option>
              <option value="Internship">Internship</option>
            </Select>

            <Select
              value={datePosted}
              onChange={(e) => {
                setDatePosted(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">Any Date Posted</option>
              <option value="24h">Last 24 hours</option>
              <option value="7d">Last 7 days</option>
              <option value="30d">Last 30 days</option>
            </Select>

            <Select
              value={source}
              onChange={(e) => {
                setSource(e.target.value);
                setPage(1);
              }}
            >
              <option value="all">All Sources</option>
              <option value="Remotive">Remotive</option>
              <option value="Arbeitnow">Arbeitnow</option>
              <option value="Jobicy">Jobicy</option>
              <option value="Remote OK">Remote OK</option>
              <option value="Greenhouse">Direct ATS (Greenhouse)</option>
              <option value="Lever">Direct ATS (Lever)</option>
              <option value="Adzuna">Adzuna</option>
            </Select>

            <Input
              value={tech}
              onChange={(e) => {
                setTech(e.target.value);
                setPage(1);
              }}
              placeholder="Technology (e.g. Next.js)"
            />

            <Input
              value={company}
              onChange={(e) => {
                setCompany(e.target.value);
                setPage(1);
              }}
              placeholder="Company name..."
            />

            <div className="flex gap-2">
              <Select
                value={currency}
                onChange={(e) => {
                  setCurrency(e.target.value);
                  setPage(1);
                }}
                className="w-24"
              >
                <option value="all">Curr</option>
                <option value="INR">INR</option>
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </Select>
              <Input
                type="number"
                value={salaryMin}
                onChange={(e) => {
                  setSalaryMin(e.target.value);
                  setPage(1);
                }}
                placeholder="Min salary"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3 sm:col-span-2 lg:col-span-4 pt-1">
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#292524] dark:text-stone-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={directOnly}
                  onChange={(e) => {
                    setDirectOnly(e.target.checked);
                    setPage(1);
                  }}
                  className="rounded border-[#F3E8DD] accent-amber-500"
                />
                Direct Company Application (ATS)
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#292524] dark:text-stone-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={worldwideOnly}
                  onChange={(e) => {
                    setWorldwideOnly(e.target.checked);
                    setPage(1);
                  }}
                  className="rounded border-[#F3E8DD] accent-amber-500"
                />
                Worldwide Remote (Work from India)
              </label>
              <label className="inline-flex items-center gap-2 text-xs font-medium text-[#292524] dark:text-stone-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={visaOnly}
                  onChange={(e) => {
                    setVisaOnly(e.target.checked);
                    setPage(1);
                  }}
                  className="rounded border-[#F3E8DD] accent-amber-500"
                />
                Visa Sponsorship Mentioned
              </label>
            </div>
          </div>
        )}
      </Card>

      {/* Results count */}
      <div className="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <div>
          Showing{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            {data?.jobs.length ?? 0}
          </span>{" "}
          of{" "}
          <span className="font-semibold text-slate-900 dark:text-white">
            {data?.total ?? 0}
          </span>{" "}
          verified live opportunities
        </div>
        {selectedKeywords.length > 0 && (
          <div className="flex items-center gap-1">
            <Filter className="h-3.5 w-3.5" />
            <span>{selectedKeywords.length} active role filters</span>
          </div>
        )}
      </div>

      {/* Job Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Card key={i} className="p-5 space-y-3">
              <div className="flex items-center gap-3">
                <Skeleton className="h-11 w-11 rounded-xl" />
                <div className="space-y-2 flex-1">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                </div>
              </div>
              <div className="flex gap-2">
                <Skeleton className="h-5 w-16 rounded-full" />
                <Skeleton className="h-5 w-20 rounded-full" />
              </div>
              <Skeleton className="h-9 w-full" />
            </Card>
          ))}
        </div>
      ) : !data?.jobs.length ? (
        <Card className="p-10 text-center">
          <div className="mx-auto max-w-md space-y-2">
            <Badge variant="secondary">No matching live jobs</Badge>
            <h3 className="text-base font-semibold text-slate-900 dark:text-white">
              No live listings matched your current filters
            </h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              We only display real, verified listings from live APIs and company ATS boards. Try broadening your location or clearing filters.
            </p>
            <div className="pt-2">
              <Button variant="outline" size="sm" onClick={resetFilters}>
                Clear all filters
              </Button>
            </div>
          </div>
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
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-slate-500">
            Page {data.page} of {data.totalPages}
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => Math.max(1, p - 1))}
            >
              <ChevronLeft className="h-4 w-4" />
              Previous
            </Button>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= data.totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      )}

      {/* Official Company Career Paths & Google Live Search for Current Filter */}
      <Card className="p-5 space-y-4 border-orange-200 dark:border-orange-900/60">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="default">Official Company Apply Paths</Badge>
              <Badge variant="outline">{effectiveLocationLabel}</Badge>
            </div>
            <h2 className="mt-1.5 text-base font-bold text-slate-900 dark:text-white">
              Direct Company Career Portals &amp; Google Search for &ldquo;{effectiveSearchTerm}&rdquo;
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Official websites, direct apply paths, and live Google/portal searches matching your active state, city, and tech stack filter.
            </p>
          </div>
        </div>

        {/* Live Google & Portal Search Buttons */}
        <div className="flex flex-wrap items-center gap-2">
          <a href={googleJobsUrl} target="_blank" rel="noopener noreferrer">
            <Button size="sm">
              <Search className="h-3.5 w-3.5" />
              Google Jobs ({effectiveLocationLabel})
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a href={googleOfficialCareersUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              <Globe className="h-3.5 w-3.5" />
              Google Official Career Pages
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          {INDIAN_JOB_PORTALS.slice(0, 6).map((portal) => (
            <a
              key={portal.id}
              href={portal.buildSearchUrl(effectiveSearchTerm, effectiveLocationLabel)}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button variant="outline" size="sm">
                {portal.name}
                <ExternalLink className="h-3 w-3" />
              </Button>
            </a>
          ))}
        </div>

        {/* Matching Official Companies */}
        {matchingCompanies.length > 0 && (
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 pt-1">
            {matchingCompanies.map((c) => {
              let domain = "";
              try {
                domain = new URL(c.website).hostname.replace(/^www\./, "");
              } catch {
                domain = "";
              }
              const siteSearchUrl = domain
                ? `https://www.google.com/search?q=${encodeURIComponent(
                    `site:${domain} (careers OR jobs OR opening) ${effectiveSearchTerm}`
                  )}`
                : c.careersUrl;

              return (
                <div
                  key={c.slug}
                  className="flex flex-col justify-between rounded-xl border border-slate-200 bg-slate-50/60 p-3.5 dark:border-slate-800 dark:bg-slate-950"
                >
                  <div>
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-1.5 font-semibold text-sm text-[#292524] dark:text-white">
                        <Building2 className="h-4 w-4 text-orange-500 shrink-0" />
                        <span>{c.name}</span>
                      </div>
                      <Badge variant="outline" className="text-[10px]">
                        {c.industry}
                      </Badge>
                    </div>
                    <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
                      <MapPin className="h-3 w-3 shrink-0" />
                      <span>{c.headquarters}</span>
                    </div>
                    <div className="mt-2 flex flex-wrap gap-1">
                      {c.techStack.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="rounded bg-white px-1.5 py-0.5 text-[10px] font-medium text-slate-700 border border-slate-200 dark:bg-slate-900 dark:border-slate-700 dark:text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3 flex items-center gap-1.5 pt-2 border-t border-slate-200/70 dark:border-slate-800">
                    <a
                      href={c.careersUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1"
                    >
                      <Button size="sm" className="w-full h-7 text-xs">
                        Direct Apply Path
                        <ExternalLink className="h-3 w-3" />
                      </Button>
                    </a>
                    <a
                      href={siteSearchUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      title={`Search ${c.name} official site on Google`}
                    >
                      <Button variant="outline" size="sm" className="h-7 px-2 text-xs">
                        Google
                      </Button>
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </Card>
    </div>
  );
}
