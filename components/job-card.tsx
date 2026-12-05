"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Bookmark,
  Briefcase,
  Building2,
  Check,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Share2,
  Sparkles,
} from "lucide-react";
import { UnifiedJob } from "@/types/job";
import { formatRelativeDate, formatSalary, cn } from "@/lib/utils";
import { calculateJobMatch } from "@/lib/matching";
import { useAppStore } from "./providers";
import { ApplyKitModal } from "./apply-kit-modal";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

export function JobCard({ job }: { job: UnifiedJob }) {
  const { isJobSaved, toggleSaveJob, profile, applications } =
    useAppStore();
  const [copied, setCopied] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);

  const saved = isJobSaved(job.id);
  const tracked = applications.find((a) => a.jobId === job.id);
  const salaryLabel = formatSalary(job.salaryMin, job.salaryMax, job.currency);
  const { score } = calculateJobMatch(job, profile);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}/jobs/${encodeURIComponent(job.id)}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <Card className="flex flex-col justify-between p-5 transition-all duration-150 hover:-translate-y-0.5 hover:border-orange-300 hover:shadow-md dark:hover:border-orange-700">
      <div>
        {/* Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#F3E8DD] bg-[#FFF7ED] font-bold text-orange-800 dark:border-stone-700 dark:bg-stone-800 dark:text-amber-300">
              {job.companyLogo ? (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={job.companyLogo}
                  alt={job.company}
                  className="h-8 w-8 rounded-lg object-contain"
                />
              ) : (
                <span>{job.company.slice(0, 2).toUpperCase()}</span>
              )}
            </div>
            <div className="min-w-0">
              <Link
                href={`/jobs/${encodeURIComponent(job.id)}`}
                className="line-clamp-1 text-base font-semibold text-[#292524] transition-colors hover:text-orange-600 dark:text-stone-100 dark:hover:text-amber-400"
              >
                {job.title}
              </Link>
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#78716C] dark:text-stone-400">
                <span className="inline-flex items-center gap-1 font-medium text-[#292524] dark:text-stone-200">
                  <Building2 className="h-3.5 w-3.5 text-orange-500" />
                  {job.company}
                </span>
                <span>•</span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-[#78716C]" />
                  {job.location}
                </span>
              </div>
            </div>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <Badge
              variant={
                score >= 80 ? "success" : score >= 60 ? "default" : "secondary"
              }
              title="Calculated from your Smart Match Profile"
            >
              <Sparkles className="h-3 w-3" />
              {score}% Match
            </Badge>
          </div>
        </div>

        {/* Meta Badges */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <Badge variant="secondary">
            <Briefcase className="h-3 w-3" />
            {job.jobType}
          </Badge>
          <Badge variant={job.isRemote ? "success" : "outline"}>
            <Globe className="h-3 w-3" />
            {job.workMode}
            {job.remoteScope && job.isRemote ? ` (${job.remoteScope})` : ""}
          </Badge>
          <Badge variant="outline">{job.experience}</Badge>
          {salaryLabel && <Badge variant="purple">{salaryLabel}</Badge>}
          <Badge
            variant={
              job.sourceCategory === "DIRECT COMPANY CAREER"
                ? "warning"
                : job.sourceCategory === "AUTHORIZED JOB FEED"
                ? "purple"
                : "default"
            }
          >
            {job.sourceCategory || (job.isDirectCompany ? "DIRECT COMPANY CAREER" : "LIVE API")}
          </Badge>
          {job.visaSponsorship && (
            <Badge variant="success">Visa Mentioned</Badge>
          )}
        </div>

        {/* Skills */}
        {job.skills.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {job.skills.slice(0, 6).map((skill) => (
              <span
                key={skill}
                className="rounded-lg bg-[#FFF7ED] px-2 py-0.5 text-[11px] font-medium text-orange-900 border border-[#F3E8DD] dark:bg-stone-800 dark:border-stone-700 dark:text-stone-300"
              >
                {skill}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#F3E8DD] pt-3 dark:border-stone-800">
        <div className="flex items-center gap-2 text-xs text-[#78716C] dark:text-stone-400">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" />
            {formatRelativeDate(job.postedAt)}
          </span>
          <span>•</span>
          <span className="font-medium text-[#292524] dark:text-stone-300">
            {job.source}
          </span>
          {tracked && (
            <Badge variant="default" className="ml-1">
              {tracked.status}
            </Badge>
          )}
        </div>

        <div className="flex items-center gap-1.5">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleSaveJob(job)}
            aria-label={saved ? "Unsave job" : "Save job"}
            title={saved ? "Remove from Saved" : "Save Job"}
          >
            <Bookmark
              className={cn(
                "h-4 w-4 transition-transform",
                saved ? "fill-orange-500 text-orange-500 scale-110" : "text-[#78716C]"
              )}
            />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={handleShare}
            aria-label="Share job"
            title="Copy job link"
          >
            {copied ? (
              <Check className="h-4 w-4 text-[#16A34A]" />
            ) : (
              <Share2 className="h-4 w-4 text-[#78716C]" />
            )}
          </Button>
          <Link href={`/jobs/${encodeURIComponent(job.id)}`}>
            <Button variant="outline" size="sm">
              Details
            </Button>
          </Link>
          <Button size="sm" onClick={() => setApplyOpen(true)}>
            Apply Now
            <ExternalLink className="h-3.5 w-3.5" />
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
