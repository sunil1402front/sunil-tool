"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  Briefcase,
  Building2,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
} from "lucide-react";
import { UnifiedJob } from "@/types/job";
import { formatRelativeDate, formatSalary, cn } from "@/lib/utils";
import { useAppStore } from "./providers";
import { ApplyKitModal } from "./apply-kit-modal";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export function JobCard({ job }: { job: UnifiedJob }) {
  const { isJobSaved, toggleSaveJob, applications, recordRecentlyViewed } =
    useAppStore();
  const [applyOpen, setApplyOpen] = useState(false);

  const saved = isJobSaved(job.id);
  const tracked = applications.find((a) => a.jobId === job.id);
  const salaryLabel =
    formatSalary(job.salaryMin, job.salaryMax, job.currency) || "Not disclosed";
  const experienceLabel = job.experience?.trim() || "Not disclosed";

  const workModeVariant =
    job.workMode === "Remote"
      ? "success"
      : job.workMode === "Hybrid"
      ? "purple"
      : "secondary";

  const jobTypeVariant =
    job.jobType === "Freelance" || job.jobType === "Contract"
      ? "default"
      : "outline";

  return (
    <Card className="flex flex-col justify-between p-5 hover:border-blue-300 dark:hover:border-blue-700">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-xs font-bold text-[#0F172A] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
              {job.companyLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={job.companyLogo}
                  alt={job.company}
                  className="h-7 w-7 rounded object-contain"
                />
              ) : (
                <span>{job.company.slice(0, 2).toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0">
              <Link
                href={`/jobs/${encodeURIComponent(job.id)}`}
                onClick={() => recordRecentlyViewed(job)}
                className="line-clamp-1 text-[15px] font-semibold text-slate-900 transition-colors hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:text-blue-400"
              >
                {job.title}
              </Link>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1 font-medium text-slate-700 dark:text-slate-300">
                  <Building2 className="h-3.5 w-3.5 text-slate-400" />
                  {job.company}
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-slate-400" />
                  {job.location}
                </span>
              </div>
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleSaveJob(job)}
            aria-label={saved ? "Unsave job" : "Save job"}
            title={saved ? "Remove from Saved Jobs" : "Save Job"}
            className="shrink-0"
          >
            <Bookmark
              className={cn(
                "h-4 w-4 transition-colors",
                saved
                  ? "fill-[#1D4ED8] text-[#1D4ED8] dark:fill-blue-400 dark:text-blue-400"
                  : "text-slate-400"
              )}
            />
          </Button>
        </div>

        {/* Status Badges */}
        <div className="flex flex-wrap items-center gap-1.5">
          <Badge variant={workModeVariant}>
            <Globe className="h-3 w-3" />
            {job.workMode}
          </Badge>
          {job.isRemote && (
            <Badge variant={job.indiaEligibleRemote ? "success" : "outline"}>
              {job.indiaEligibleRemote ? "India Eligible" : job.remoteScope || "Region Restricted"}
            </Badge>
          )}
          <Badge variant={jobTypeVariant}>
            <Briefcase className="h-3 w-3" />
            {job.jobType}
          </Badge>
          {job.isDirectCompany && (
            <Badge variant="default">Direct Company</Badge>
          )}
          {tracked && <Badge variant="success">{tracked.status}</Badge>}
        </div>

        {/* Compensation & Experience (never invented) */}
        <div className="grid grid-cols-2 gap-2 rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/60">
          <div className="min-w-0">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Salary
            </span>
            <span className="truncate block font-medium text-slate-800 dark:text-slate-200">
              {salaryLabel}
            </span>
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Experience
            </span>
            <span className="truncate block font-medium text-slate-800 dark:text-slate-200">
              {experienceLabel}
            </span>
          </div>
        </div>

        {/* Skills */}
        {job.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {job.skills.slice(0, 5).map((skill) => (
              <span
                key={skill}
                className="rounded-md border border-slate-200 bg-white px-2 py-0.5 text-[11px] font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 min-w-0">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          <span>{formatRelativeDate(job.postedAt)}</span>
          <span>•</span>
          <span className="truncate font-medium text-slate-700 dark:text-slate-300">
            {job.source}
            {job.sourcesList && job.sourcesList.length > 1
              ? ` (+${job.sourcesList.length - 1})`
              : ""}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link
            href={`/jobs/${encodeURIComponent(job.id)}`}
            onClick={() => recordRecentlyViewed(job)}
          >
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </Link>
          <Button size="sm" onClick={() => setApplyOpen(true)}>
            Apply Now
            <ExternalLink className="h-3 w-3" />
          </Button>
        </div>
      </div>

      <ApplyKitModal
        job={job}
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
      />
    </Card>
  );
}
