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
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Share2,
  Sparkles,
} from "lucide-react";
import { ApplicationStatus, UnifiedJob } from "@/types/job";
import { calculateJobMatch } from "@/lib/matching";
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
    profile,
    applications,
    upsertApplication,
  } = useAppStore();

  const [copied, setCopied] = useState(false);
  const [applyOpen, setApplyOpen] = useState(false);
  const existingApp = applications.find((a) => a.jobId === jobId);
  const [status, setStatus] = useState<ApplicationStatus>(
    existingApp?.status || "Interested"
  );
  const [notes, setNotes] = useState(existingApp?.notes || "");
  const [savedToast, setSavedToast] = useState(false);

  useEffect(() => {
    if (existingApp) {
      setStatus(existingApp.status);
      setNotes(existingApp.notes);
    }
  }, [existingApp]);

  const { data, isLoading, error } = useQuery<{ job: UnifiedJob }>({
    queryKey: ["job-detail", jobId],
    queryFn: async () => {
      const res = await fetch(`/api/jobs/${encodeURIComponent(jobId)}`);
      if (!res.ok) throw new Error("Job not found");
      return res.json();
    },
  });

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
        <h1 className="text-lg font-bold">Job listing not found</h1>
        <p className="text-sm text-slate-500">
          This listing may have expired or been removed by the source provider.
        </p>
        <Link href="/jobs">
          <Button variant="outline" size="sm">
            <ArrowLeft className="h-4 w-4" />
            Back to Jobs
          </Button>
        </Link>
      </Card>
    );
  }

  const job = data.job;
  const saved = isJobSaved(job.id);
  const salary = formatSalary(job.salaryMin, job.salaryMax, job.currency);
  const match = calculateJobMatch(job, profile);
  const linkedInSearchUrl = `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
    `${job.title} ${job.company}`
  )}`;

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

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        href="/jobs"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:underline dark:text-amber-400"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Jobs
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

              <Badge variant={match.score >= 80 ? "success" : "default"}>
                <Sparkles className="h-3.5 w-3.5" />
                {match.score}% Match
              </Badge>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">
                <Briefcase className="h-3 w-3" />
                {job.jobType}
              </Badge>
              <Badge variant={job.isRemote ? "success" : "outline"}>
                <Globe className="h-3 w-3" />
                {job.workMode}
                {job.remoteScope ? ` (${job.remoteScope})` : ""}
              </Badge>
              <Badge variant="outline">{job.experience}</Badge>
              {salary && <Badge variant="purple">{salary}</Badge>}
              <Badge variant="default">Source: {job.source}</Badge>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-2 pt-2">
              <Button onClick={() => setApplyOpen(true)}>
                Apply Now (Auto-Fill + CV)
                <ExternalLink className="h-4 w-4" />
              </Button>
              <a
                href={job.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline">
                  View Original Job
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
              <a
                href={linkedInSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline">
                  Search on LinkedIn
                  <ExternalLink className="h-4 w-4" />
                </Button>
              </a>
              <Button variant="outline" onClick={() => toggleSaveJob(job)}>
                <Bookmark
                  className={`h-4 w-4 ${
                    saved ? "fill-orange-500 text-orange-600" : ""
                  }`}
                />
                {saved ? "Saved" : "Save Job"}
              </Button>
              <Button variant="ghost" size="icon" onClick={handleShare}>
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
              Job Description &amp; Responsibilities
            </h2>
            <p className="whitespace-pre-line text-sm leading-relaxed text-slate-700 dark:text-slate-300">
              {job.description || "View the original listing for the full description."}
            </p>

            {job.skills.length > 0 && (
              <div className="pt-2">
                <h3 className="mb-2 text-sm font-semibold text-slate-900 dark:text-white">
                  Required &amp; Detected Skills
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

        {/* Sidebar: Match Breakdown & Application Tracker */}
        <div className="space-y-5">
          <Card className="p-5 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">
              Smart Match Breakdown ({match.score}%)
            </h3>
            {match.reasons.length > 0 ? (
              <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                {match.reasons.map((r) => (
                  <li key={r} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-slate-500">
                Update your profile skills to refine match scoring.
              </p>
            )}
            <Link href="/profile" className="block pt-1">
              <Button variant="outline" size="sm" className="w-full">
                Customize Match Profile
              </Button>
            </Link>
          </Card>

          <Card className="p-5">
            <form onSubmit={handleSaveTracker} className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                Application Tracker
              </h3>
              <p className="text-xs text-slate-500">
                Track your progress after applying on the employer&apos;s official website.
              </p>
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-400">
                  Status
                </label>
                <Select
                  value={status}
                  onChange={(e) =>
                    setStatus(e.target.value as ApplicationStatus)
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
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Recruiter contact, interview date, salary discussed..."
                  className="w-full rounded-lg border border-slate-200 bg-white p-2.5 text-xs text-slate-900 focus:outline-none focus:ring-2 focus:ring-orange-400 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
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
