"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useQuery } from "@tanstack/react-query";
import { Building2, ExternalLink, MapPin, Search } from "lucide-react";
import { CompanyEntry } from "@/types/job";
import { formatRelativeDate } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";

interface CompanyWithCounts extends CompanyEntry {
  openPositionsCount: number;
  frontendPositionsCount: number;
  lastCheckedAt: string;
}

export default function CompaniesPage() {
  const [search, setSearch] = useState("");
  const [onlyGujarat, setOnlyGujarat] = useState(false);
  const [onlyLiveAts, setOnlyLiveAts] = useState(false);

  const { data, isLoading } = useQuery<{
    companies: CompanyWithCounts[];
    lastSyncedAt: string;
  }>({
    queryKey: ["companies"],
    queryFn: async () => {
      const res = await fetch("/api/companies");
      if (!res.ok) throw new Error("Failed to load companies");
      return res.json();
    },
  });

  const filtered = (data?.companies ?? []).filter((c) => {
    if (onlyGujarat && !c.isGujaratBased && !c.indiaHubs.some((h) => /ahmedabad|gandhinagar|surat/i.test(h))) {
      return false;
    }
    if (onlyLiveAts && (!c.atsType || c.atsType === "none")) {
      return false;
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      return (
        c.name.toLowerCase().includes(q) ||
        c.industry.toLowerCase().includes(q) ||
        c.headquarters.toLowerCase().includes(q) ||
        c.indiaHubs.some((h) => h.toLowerCase().includes(q)) ||
        c.techStack.some((t) => t.toLowerCase().includes(q))
      );
    }
    return true;
  });

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Direct Company Career Directory
        </h1>
        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Official career pages and live public ATS integrations (Greenhouse &amp; Lever) for Indian tech giants, Gujarat IT hubs, and global product companies.
        </p>
      </div>

      <Card className="p-4 flex flex-wrap items-center gap-3">
        <div className="relative flex-1 min-w-[240px]">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <Input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search company, city (Ahmedabad, Bangalore), or tech stack..."
            className="pl-9"
          />
        </div>
        <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={onlyGujarat}
            onChange={(e) => setOnlyGujarat(e.target.checked)}
          />
          Gujarat Hubs Only
        </label>
        <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer">
          <input
            type="checkbox"
            checked={onlyLiveAts}
            onChange={(e) => setOnlyLiveAts(e.target.checked)}
          />
          Live ATS API Connected
        </label>
      </Card>

      {isLoading ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {Array.from({ length: 6 }).map((_, i) => (
            <Skeleton key={i} className="h-48 rounded-xl" />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filtered.map((c) => (
            <Card key={c.slug} className="flex flex-col justify-between p-5">
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <Link
                      href={`/companies/${c.slug}`}
                      className="inline-flex items-center gap-1.5 text-base font-bold text-slate-900 hover:text-orange-600 dark:text-white"
                    >
                      <Building2 className="h-4 w-4 text-orange-600" />
                      {c.name}
                    </Link>
                    <div className="text-xs text-slate-500">{c.industry}</div>
                  </div>
                  {c.atsType && c.atsType !== "none" ? (
                    <Badge variant="success">
                      {c.openPositionsCount} Live ATS
                    </Badge>
                  ) : (
                    <Badge variant="outline">Official Careers</Badge>
                  )}
                </div>

                <p className="mt-2 text-xs text-slate-600 dark:text-slate-400">
                  {c.description}
                </p>

                <div className="mt-3 flex items-center gap-1.5 text-xs text-slate-500">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />
                  <span>
                    HQ: {c.headquarters}
                    {c.indiaHubs.length > 0 && ` • India: ${c.indiaHubs.slice(0, 3).join(", ")}`}
                  </span>
                </div>

                <div className="mt-3 flex flex-wrap gap-1.5">
                  {c.techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-md bg-slate-100 px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:bg-slate-800 dark:text-slate-300"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs text-slate-500 dark:border-slate-800">
                <span>Checked {formatRelativeDate(c.lastCheckedAt)}</span>
                <div className="flex gap-1.5">
                  <Link href={`/companies/${c.slug}`}>
                    <Button variant="outline" size="sm">
                      Profile
                    </Button>
                  </Link>
                  <a
                    href={c.careersUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button size="sm">
                      Careers <ExternalLink className="h-3 w-3" />
                    </Button>
                  </a>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
