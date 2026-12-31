"use client";

import React, { Suspense, useState } from "react";
import { ExternalLink } from "lucide-react";
import { GujaratCompanyAuditSection } from "@/components/gujarat-company-audit";
import { JobExplorer } from "@/components/job-explorer";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

const GUJARAT_CITIES = [
  "all",
  "Ahmedabad",
  "Gandhinagar",
  "GIFT City",
  "Surat",
  "Vadodara",
  "Rajkot",
];

const GUJARAT_ROLES = [
  "React Developer",
  "Frontend Developer",
  "Next.js Developer",
  "Web Developer",
  "PHP Developer",
  "Laravel Developer",
];

function OnSiteJobsInner() {
  const [selectedCity, setSelectedCity] = useState("all");
  const [portalRole, setPortalRole] = useState("React Developer");

  const cityQueryLabel =
    selectedCity === "all" ? "Ahmedabad, Gujarat" : `${selectedCity}, Gujarat`;

  return (
    <div className="space-y-6">
      {/* Gujarat Priority Banner & City Selector */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-1.5 flex flex-wrap items-center gap-2">
              <Badge variant="success">Gujarat Priority</Badge>
              <Badge variant="outline">
                Ahmedabad • Gandhinagar • GIFT City • Surat • Vadodara • Rajkot
              </Badge>
            </div>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Gujarat On-Site &amp; Hybrid Opportunities
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              Filtered exclusively to Gujarat by default so you never see irrelevant states unless you change the state filter.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Select
              aria-label="Select Gujarat City"
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-44"
            >
              <option value="all">All Gujarat Cities</option>
              {GUJARAT_CITIES.filter((c) => c !== "all").map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </Select>

            <Select
              aria-label="Target Role for Portal Links"
              value={portalRole}
              onChange={(e) => setPortalRole(e.target.value)}
              className="w-44"
            >
              {GUJARAT_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </div>
        </div>

        {/* Direct Portal Links for Gujarat City + Role */}
        <div className="flex flex-wrap items-center gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
          <span className="text-xs font-medium text-slate-500">
            Search {portalRole} in {cityQueryLabel}:
          </span>
          <a
            href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
              portalRole
            )}&location=${encodeURIComponent(cityQueryLabel)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm">
              LinkedIn <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a
            href={`https://in.indeed.com/jobs?q=${encodeURIComponent(
              portalRole
            )}&l=${encodeURIComponent(cityQueryLabel)}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm">
              Indeed <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a
            href={`https://www.naukri.com/${portalRole
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}-jobs-in-${(selectedCity === "all"
              ? "ahmedabad"
              : selectedCity
            )
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm">
              Naukri <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a
            href={`https://www.glassdoor.co.in/Job/india-${portalRole
              .toLowerCase()
              .replace(/[^a-z0-9]+/g, "-")}-jobs-SRCH_IL.0,5_IN115.htm`}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="outline" size="sm">
              Glassdoor <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
        </div>
      </Card>

      {/* Main Gujarat Job Explorer */}
      <JobExplorer
        key={selectedCity}
        title={
          selectedCity === "all"
            ? "On-Site Jobs in Gujarat"
            : `On-Site Jobs in ${selectedCity}, Gujarat`
        }
        subtitle="React, Frontend, Next.js, Web, PHP & Laravel roles across Ahmedabad, Gandhinagar, GIFT City, Surat, Vadodara & Rajkot."
        fixedCountry="India"
        fixedState="Gujarat"
        fixedCity={selectedCity === "all" ? undefined : selectedCity}
        fixedOnsiteOnly
        showGujaratCities
        showPortalLinks={false}
      />

      {/* Live Audited Gujarat IT Company Career Directory */}
      <GujaratCompanyAuditSection selectedCity={selectedCity} />
    </div>
  );
}

export default function OnSiteJobsPage() {
  return (
    <Suspense fallback={<Skeleton className="h-96 w-full rounded-xl" />}>
      <OnSiteJobsInner />
    </Suspense>
  );
}
