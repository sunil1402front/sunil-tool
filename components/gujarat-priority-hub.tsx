"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Building2, ExternalLink, MapPin, Search } from "lucide-react";
import { COMPANY_DIRECTORY } from "@/lib/companies";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { Select } from "./ui/select";

const GUJARAT_CITIES = [
  "Ahmedabad",
  "Gandhinagar",
  "GIFT City",
  "Surat",
  "Vadodara",
  "Rajkot",
  "Anand",
  "Bhavnagar",
];

const TARGET_ROLES = [
  "React.js Developer",
  "Next.js Developer",
  "Frontend Developer",
  "TypeScript Developer",
  "Full Stack JavaScript Developer",
  "UI Developer",
];

export function GujaratPriorityHub() {
  const [city, setCity] = useState("Ahmedabad");
  const [role, setRole] = useState("React.js Developer");

  const gujaratCompanies = COMPANY_DIRECTORY.filter(
    (c) =>
      c.isGujaratBased ||
      c.indiaHubs.some((h) =>
        /ahmedabad|gandhinagar|gift city|surat|vadodara|rajkot/i.test(h)
      )
  );

  const googleJobsUrl = `https://www.google.com/search?q=${encodeURIComponent(
    `${role} jobs in ${city} Gujarat`
  )}&ibp=htl;jobs`;

  const linkedInUrl = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
    role
  )}&location=${encodeURIComponent(`${city}, Gujarat, India`)}`;

  const naukriUrl = `https://www.naukri.com/${role
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}-jobs-in-${city
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")}`;

  const indeedUrl = `https://in.indeed.com/jobs?q=${encodeURIComponent(
    role
  )}&l=${encodeURIComponent(`${city}, Gujarat`)}`;

  const cutshortUrl = `https://cutshort.io/jobs?q=${encodeURIComponent(
    `${role} ${city}`
  )}`;

  const instahyreUrl = `https://www.instahyre.com/search-jobs/?q=${encodeURIComponent(
    role
  )}`;

  return (
    <Card className="border-orange-200/80 bg-gradient-to-br from-[#FFF7ED] via-white to-amber-50/50 p-5 space-y-4 dark:border-orange-900/50 dark:from-stone-900 dark:via-stone-900 dark:to-stone-950">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <Badge variant="success">Priority #1 • Gujarat Tech Hub</Badge>
            <Badge variant="outline">Ahmedabad • GIFT City • Surat • Vadodara</Badge>
          </div>
          <h2 className="mt-2 text-lg font-bold text-slate-900 dark:text-white">
            Gujarat React.js, Next.js &amp; Frontend Hiring Hub
          </h2>
          <p className="text-xs text-slate-600 dark:text-slate-400">
            Instant live search across Google Jobs, LinkedIn, Naukri, Indeed, Cutshort + direct official career portals of Gujarat IT companies.
          </p>
        </div>

        <Link href="/jobs/india/gujarat">
          <Button variant="outline" size="sm">
            Open Full Gujarat Explorer
          </Button>
        </Link>
      </div>

      {/* Live Multi-Portal Search Launcher */}
      <div className="rounded-xl border border-slate-200 bg-white p-4 space-y-3 dark:border-slate-800 dark:bg-slate-950">
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Gujarat City
            </label>
            <Select value={city} onChange={(e) => setCity(e.target.value)}>
              {GUJARAT_CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}, Gujarat
                </option>
              ))}
            </Select>
          </div>
          <div>
            <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              Target Role
            </label>
            <Select value={role} onChange={(e) => setRole(e.target.value)}>
              {TARGET_ROLES.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </Select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2 pt-1">
          <a href={googleJobsUrl} target="_blank" rel="noopener noreferrer">
            <Button size="sm">
              <Search className="h-3.5 w-3.5" />
              Google Jobs ({city})
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a href={linkedInUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              LinkedIn ({city})
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a href={naukriUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              Naukri ({city})
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a href={indeedUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              Indeed India ({city})
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a href={cutshortUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              Cutshort
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a href={instahyreUrl} target="_blank" rel="noopener noreferrer">
            <Button variant="outline" size="sm">
              Instahyre
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
          <a
            href="https://employment.gujarat.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button variant="ghost" size="sm">
              Gujarat Govt Portal
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
        </div>
      </div>

      {/* Direct Gujarat IT Companies Official Career Portals */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold uppercase tracking-wider text-slate-600 dark:text-slate-400">
            Verified Gujarat IT Companies &amp; Official Career Pages ({gujaratCompanies.length})
          </span>
          <Link
            href="/companies"
            className="text-xs font-medium text-orange-600 hover:underline dark:text-amber-400"
          >
            View All Companies
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {gujaratCompanies.map((comp) => (
            <div
              key={comp.slug}
              className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2.5 dark:border-slate-800 dark:bg-slate-950"
            >
              <div className="min-w-0">
                <Link
                  href={`/companies/${comp.slug}`}
                  className="flex items-center gap-1.5 truncate text-xs font-semibold text-[#292524] hover:text-orange-600 dark:text-white"
                >
                  <Building2 className="h-3.5 w-3.5 shrink-0 text-orange-500" />
                  <span className="truncate">{comp.name}</span>
                </Link>
                <div className="flex items-center gap-1 truncate text-[11px] text-slate-500">
                  <MapPin className="h-3 w-3 shrink-0" />
                  <span className="truncate">{comp.headquarters}</span>
                </div>
              </div>
              <a
                href={comp.careersUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
                title={`Open ${comp.name} official careers`}
              >
                <Button variant="outline" size="sm" className="h-7 px-2 text-[11px]">
                  Careers <ExternalLink className="h-3 w-3" />
                </Button>
              </a>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
}
