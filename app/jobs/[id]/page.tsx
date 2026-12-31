"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import {
  ArrowLeft,
  Bookmark,
  Briefcase,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Share2,
  ShieldCheck,
} from "lucide-react";
import { ApplicationStatus, UnifiedJob } from "@/types/job";
import { formatRelativeDate, formatSalary } from "@/lib/utils";
import { useAppStore } from "@/components/providers";
import { ApplyKitModal } from "@/components/apply-kit-modal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";
import { Skeleton } from "@/components/ui/skeleton";

const STATUS_OPTIONS: ApplicationStatus[] = [
  "Interested",
  "Saved",
  "Applied",
  "Interview",
  "Rejected",
  "Selected",
];

export default function JobDetailPage() {
  const params = useParams<{ id: string }>();
  const jobId = decodeURIComponent(params.id);
  const {
    isJobSaved,
    toggleSaveJob,
    applications,
    upsertApplication,
    recordRecentlyViewed,
  } = useAppStore();

  const [copied, setCopied] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const existingApp = applications.find((a) => a.jobId === jobId);
  const [statusOverride, setStatusOverride] = useState<ApplicationStatus | null>(
    null
  );
  const [notesOverride, setNotesOverride] = useState<string | null>(null);
  const [savedToast, setSavedToast] = useState(false);
  const [linkStatus, setLinkStatus] = useState<{
    checked: boolean;
    valid?: boolean;
    httpStatus?: number | null;
    checkedAt?: string;
  }>({ checked: false });
  const [verifyingLink, setVerifyingLink] = useState(false);

  const status = statusOverride ?? existingApp?.status ?? "Interested";
  const notes = notesOverride ?? existingApp?.notes ?? "";

  const { data, isLoading, error } = useQuery<{ job: UnifiedJob }>({
    queryKey: ["job-detail", jobId],
    queryFn: async () => {
      const res = await fetch(`/api/jobs/${encodeURIComponent(jobId)}`);
      if (!res.ok) throw new Error("Job not found");
      return res.json();
    },
  });

  useEffect(() => {
    if (data?.job) {
      recordRecentlyViewed(data.job);
    }
  }, [data?.job, recordRecentlyViewed]);

  if (isLoading) {
    return (
      <div className="space-y-4 max-w-4xl">
        <Skeleton className="h-8 w-40" />
        <Skeleton className="h-64 w-full rounded-xl" />
      </div>
    );
  }

  if (error || !data?.job) {
    return (
      <Card className="p-8 max-w-2xl space-y-3">
        <h1 className="text-lg font-bold">Opportunity not found</h1>
        <p className="text-sm text-slate-500">
          This listing may have expired or been removed by the source provider.
        </p>
        <Link href="/jobs">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back to Opportunities
          </Button>
        </Link>
      </Card>
    );
  }

  const job = data.job;
  const saved = isJobSaved(job.id);
  const salary =
    formatSalary(job.salaryMin, job.salaryMax, job.currency) || "Not disclosed";
  const experienceLabel = job.experience?.trim() || "Not disclosed";

  const handleSaveTracker = (e: React.FormEvent) => {
    e.preventDefault();
    upsertApplication(job, status, notes);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const handleVerifyLink = async () => {
    setVerifyingLink(true);
    try {
      const res = await fetch("/api/verify-link", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url: job.applyUrl }),
      });
      if (res.ok) {
        const result = (await res.json()) as {
          valid: boolean;
          status: number | null;
          checkedAt: string;
        };
        setLinkStatus({
          checked: true,
          valid: result.valid,
          httpStatus: result.status,
          checkedAt: result.checkedAt,
        });
      }
    } finally {
      setVerifyingLink(false);
    }
  };

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:underline dark:text-blue-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Opportunities
      </Link>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Main Job Info */}
        <div className="space-y-5 lg:col-span-2">
          <Card className="p-6 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                  {job.title}
                </h1>
                <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-slate-600 dark:text-slate-400">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800 dark:text-slate-200">
                    <Building2 className="h-4 w-4 text-slate-400" />
                    {job.company}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    {job.location}
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Clock className="h-4 w-4 text-slate-400" />
                    Posted {formatRelativeDate(job.postedAt)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant={job.workMode === "Remote" ? "success" : "secondary"}>
                <Globe className="h-3 w-3" />
                {job.workMode}
              </Badge>
              <Badge variant="outline">
                <Briefcase className="h-3 w-3" />
                {job.jobType}
              </Badge>
              <Badge variant="outline">Experience: {experienceLabel}</Badge>
              <Badge variant="purple">Salary: {salary}</Badge>
              <Badge variant="default">Source: {job.source}</Badge>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Button onClick={() => setApplyOpen(true)}>
                Apply Now
                <ExternalLink className="h-4 w-4" />
              </Button>
              <a
                href={job.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline">
                  Original Source
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
              <Button variant="outline" onClick={() => toggleSaveJob(job)}>
                <Bookmark
                  className={`h-4 w-4 ${
                    saved ? "fill-[#1D4ED8] text-[#1D4ED8]" : ""
                  }`}
                />
                {saved ? "Saved" : "Save"}
              </Button>
              <Button variant="ghost" size="icon" onClick={handleShare} aria-label="Share job">
                {copied ? (
                  <Check className="h-4 w-4 text-emerald-600" />
                ) : (
                  <Share2 className="h-4 w-4" />
                )}
              </Button>
            </div>
          </Card>

          {/* Description */}
          <Card className="p-6 space-y-4">
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              Role Details &amp; Requirements
            </h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {job.description || "Open the original application link for the full description."}
            </p>

            {job.skills.length > 0 && (
              <div className="pt-2">
                <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">
                  Technology Stack
                </h3>
                <div className="flex flex-wrap gap-2">
                  {job.skills.map((s) => (
                    <Badge key={s} variant="secondary">
                      {s}
                    </Badge>
                  ))}
                </div>
              </div>
            )}
          </Card>
        </div>

        {/* Sidebar: Source Verification & Application Tracker */}
        <div className="space-y-5">
          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#1D4ED8]" />
              Listing Quality &amp; Verification
            </h3>
            <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
              <div>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  Source:
                </span>{" "}
                {job.source}
              </div>
              {job.sourcesList && job.sourcesList.length > 1 && (
                <div>
                  <span className="font-medium text-slate-800 dark:text-slate-200">
                    Also listed on:
                  </span>{" "}
                  <span className="inline-flex flex-wrap gap-1.5 mt-1">
                    {job.sourcesList.map((ref) => (
                      <a
                        key={ref.name}
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#1D4ED8] hover:underline"
                      >
                        {ref.name}
                      </a>
                    ))}
                  </span>
                </div>
              )}
              <div>
                <span className="font-medium text-slate-800 dark:text-slate-200">
                  Last Checked:
                </span>{" "}
                {formatRelativeDate(job.lastCheckedAt || job.lastVerifiedAt)}
              </div>
              {linkStatus.checked && (
                <div className="flex items-center gap-1.5 pt-1 text-xs">
                  <CheckCircle2
                    className={`h-3.5 w-3.5 ${
                      linkStatus.valid ? "text-emerald-600" : "text-amber-600"
                    }`}
                  />
                  <span>
                    {linkStatus.valid
                      ? `Application link reachable (HTTP ${linkStatus.httpStatus})`
                      : "Could not verify automatically — open directly to check"}
                  </span>
                </div>
              )}
            </div>
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              loading={verifyingLink}
              onClick={handleVerifyLink}
            >
              Verify Application Link
            </Button>
          </Card>

          <Card className="p-5">
            <form onSubmit={handleSaveTracker} className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Application Tracker
              </h3>
              <p className="text-xs text-slate-500">
                Track your status after applying on the official company or source page.
              </p>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Status
                </label>
                <Select
                  value={status}
                  onChange={(e) =>
                    setStatusOverride(e.target.value as ApplicationStatus)
                  }
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </Select>
              </div>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Notes
                </label>
                <textarea
                  rows={3}
                  value={notes}
                  onChange={(e) => setNotesOverride(e.target.value)}
                  placeholder="Recruiter contact, interview date, compensation discussed..."
                  className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
              <Button type="submit" size="sm" className="w-full">
                {savedToast ? "Saved to Tracker!" : "Save Application Status"}
              </Button>
            </form>
          </Card>
        </div>
      </div>

      <ApplyKitModal
        job={job}
        open={applyOpen}
        onClose={() => setApplyOpen(false)}
      />
    </div>
  );
}
