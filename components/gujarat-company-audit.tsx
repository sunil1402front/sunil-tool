"use client";

import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Building2,
  CheckCircle2,
  ExternalLink,
  MapPin,
  RefreshCw,
  ShieldAlert,
} from "lucide-react";
import { ManagedCompany } from "@/lib/job-sources/ats/career-crawler";
import { formatRelativeDate } from "@/lib/utils";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Input } from "./ui/input";
import { Select } from "./ui/select";
import { Skeleton } from "./ui/skeleton";

interface AuditedCompany extends ManagedCompany {
  openPositionsCount: number;
  frontendPositionsCount: number;
  lastCheckedAt: string;
}

const AREA_OPTIONS = [
  "all",
  "Prahlad Nagar",
  "Science City",
  "SG Highway",
  "GIFT City",
  "Bodakdev",
  "Gandhinagar",
  "Surat",
];

export function GujaratCompanyAuditSection({
  defaultTech = "all",
  selectedCity = "all",
}: {
  defaultTech?: "all" | "php-laravel" | "react-next";
  selectedCity?: string;
}) {
  const queryClient = useQueryClient();
  const [area, setArea] = useState("all");
  const [tech, setTech] = useState<string>(defaultTech);
  const [statusFilter, setStatusFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [auditing, setAuditing] = useState(false);
  const [verifyingSlug, setVerifyingSlug] = useState<string | null>(null);

  const { data, isLoading } = useQuery<{
    companies: AuditedCompany[];
    lastSyncedAt: string;
  }>({
    queryKey: ["companies-audit"],
    queryFn: async () => {
      const res = await fetch("/api/companies");
      if (!res.ok) throw new Error("Failed to fetch audited companies");
      return res.json();
    },
  });

  const handleReAuditAll = async () => {
    setAuditing(true);
    try {
      await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sync_all" }),
      });
      await queryClient.invalidateQueries({ queryKey: ["companies-audit"] });
      await queryClient.invalidateQueries({ queryKey: ["jobs"] });
      await queryClient.invalidateQueries({ queryKey: ["dashboard-jobs"] });
    } finally {
      setAuditing(false);
    }
  };

  const handleVerifyOne = async (slug: string) => {
    setVerifyingSlug(slug);
    try {
      await fetch("/api/companies", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify", slug }),
      });
      await queryClient.invalidateQueries({ queryKey: ["companies-audit"] });
    } finally {
      setVerifyingSlug(null);
    }
  };

  const gujaratCompanies = (data?.companies ?? []).filter((c) => {
    const isGuj =
      c.isGujaratBased ||
      /ahmedabad|gandhinagar|gift city|surat|vadodara|rajkot/i.test(
        `${c.headquarters} ${c.indiaHubs.join(" ")}`
      );
    if (!isGuj) return false;

    if (selectedCity !== "all") {
      const locHay = `${c.headquarters} ${c.area || ""} ${c.indiaHubs.join(" ")}`.toLowerCase();
      if (!locHay.includes(selectedCity.toLowerCase())) return false;
    }

    if (area !== "all") {
      const areaHay = `${c.area || ""} ${c.headquarters} ${c.indiaHubs.join(" ")}`.toLowerCase();
      if (!areaHay.includes(area.toLowerCase())) return false;
    }

    if (tech === "php-laravel") {
      const hasPhp = c.techStack.some((t) => /php|laravel|wordpress/i.test(t));
      if (!hasPhp) return false;
    } else if (tech === "react-next") {
      const hasReact = c.techStack.some((t) => /react|next|frontend|typescript/i.test(t));
      if (!hasReact) return false;
    }

    if (statusFilter === "verified") {
      if (c.careerCheckStatus !== "verified" && c.openPositionsCount === 0) return false;
    } else if (statusFilter === "accessible") {
      if (c.careerCheckStatus !== "accessible" && c.careerCheckStatus !== "verified") {
        return false;
      }
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      const hay = `${c.name} ${c.area || ""} ${c.headquarters} ${c.industry} ${c.techStack.join(" ")}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }

    return true;
  });

  const verifiedCount = gujaratCompanies.filter(
    (c) => c.careerCheckStatus === "verified" || c.openPositionsCount > 0
  ).length;
  const accessibleCount = gujaratCompanies.filter(
    (c) => c.careerCheckStatus === "accessible" || c.careerCheckStatus === "verified"
  ).length;
  const restrictedOrErrorCount = gujaratCompanies.filter(
    (c) => c.careerCheckStatus === "blocked" || c.careerCheckStatus === "error"
  ).length;

  return (
    <Card className="p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="mb-1.5 flex flex-wrap items-center gap-2">
            <Badge variant="default">
              {gujaratCompanies.length} Official Gujarat Companies
            </Badge>
            <Badge variant="success">{accessibleCount} Accessible (HTTP 200)</Badge>
            <Badge variant="purple">{verifiedCount} With Extracted Openings</Badge>
            {restrictedOrErrorCount > 0 && (
              <Badge variant="outline">
                {restrictedOrErrorCount} Restricted / Direct Apply
              </Badge>
            )}
          </div>
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Audited Ahmedabad, Science City, Prahlad Nagar &amp; GIFT City Company Career Pages
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Many Gujarat IT firms load jobs via client-side JS or direct-apply forms without public JSON-LD. We audit every official career page live and link you directly to it.
          </p>
        </div>

        <Button
          variant="outline"
          size="sm"
          onClick={handleReAuditAll}
          loading={auditing}
        >
          {!auditing && <RefreshCw className="h-3.5 w-3.5" />}
          Re-Audit Career Pages
        </Button>
      </div>

      {/* Filters */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        <Input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search company, area, stack..."
        />

        <Select
          aria-label="Ahmedabad / Gujarat Area"
          value={area}
          onChange={(e) => setArea(e.target.value)}
        >
          <option value="all">All Ahmedabad &amp; Gujarat Hubs</option>
          {AREA_OPTIONS.filter((a) => a !== "all").map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </Select>

        <Select
          aria-label="Technology Focus"
          value={tech}
          onChange={(e) => setTech(e.target.value)}
        >
          <option value="all">All Tech Stacks</option>
          <option value="php-laravel">PHP &amp; Laravel Companies</option>
          <option value="react-next">React &amp; Next.js Companies</option>
        </Select>

        <Select
          aria-label="Audit Status"
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
        >
          <option value="all">All Audit Statuses</option>
          <option value="accessible">Accessible (HTTP 200)</option>
          <option value="verified">With Extracted Openings</option>
        </Select>
      </div>

      {/* Company Grid */}
      {isLoading ? (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-36 rounded-xl" />
          ))}
        </div>
      ) : gujaratCompanies.length === 0 ? (
        <div className="rounded-lg border border-slate-200 p-6 text-center text-sm text-slate-500 dark:border-slate-800">
          No Gujarat companies matched your selected area/stack filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {gujaratCompanies.map((c) => {
            const status = c.careerCheckStatus || "unchecked";
            return (
              <div
                key={c.slug}
                className="flex flex-col justify-between gap-3 rounded-xl border border-slate-200 p-4 dark:border-slate-800"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 dark:text-white">
                        <Building2 className="h-3.5 w-3.5 shrink-0 text-[#1D4ED8]" />
                        <span className="truncate">{c.name}</span>
                      </div>
                      <div className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-500">
                        <MapPin className="h-3 w-3 shrink-0" />
                        <span className="truncate">
                          {c.area ? `${c.area} • ` : ""}
                          {c.headquarters}
                        </span>
                      </div>
                    </div>

                    <Badge
                      variant={
                        status === "verified" || c.openPositionsCount > 0
                          ? "success"
                          : status === "accessible"
                          ? "default"
                          : status === "blocked" || status === "error"
                          ? "warning"
                          : "outline"
                      }
                      className="shrink-0"
                    >
                      {status === "verified" || c.openPositionsCount > 0 ? (
                        <>
                          <CheckCircle2 className="h-3 w-3" />
                          {c.openPositionsCount} live
                        </>
                      ) : status === "accessible" ? (
                        <>HTTP {c.httpStatus || 200}</>
                      ) : status === "blocked" ? (
                        <>
                          <ShieldAlert className="h-3 w-3" />
                          Direct Link
                        </>
                      ) : status === "error" ? (
                        <>HTTP {c.httpStatus || "Err"}</>
                      ) : (
                        <>Pending</>
                      )}
                    </Badge>
                  </div>

                  <p className="line-clamp-2 text-[11px] text-slate-500 dark:text-slate-400">
                    {c.description}
                  </p>

                  <div className="flex flex-wrap gap-1">
                    {c.techStack.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded border border-slate-200 bg-slate-50 px-1.5 py-0.5 text-[10px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-2.5 text-[11px] text-slate-400 dark:border-slate-800">
                  <span>
                    Checked {formatRelativeDate(c.lastCheckedAt)}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <Button
                      variant="ghost"
                      size="sm"
                      loading={verifyingSlug === c.slug}
                      onClick={() => handleVerifyOne(c.slug)}
                      className="h-7 px-2 text-[11px]"
                    >
                      Check
                    </Button>
                    <a
                      href={c.careersUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Button variant="outline" size="sm" className="h-7 px-2.5 text-[11px]">
                        Careers <ExternalLink className="h-3 w-3" />
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
