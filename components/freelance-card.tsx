"use client";

import React from "react";
import Link from "next/link";
import {
  Bookmark,
  Building2,
  Clock,
  ExternalLink,
  Globe,
} from "lucide-react";
import { FreelanceProject, UnifiedJob } from "@/types/job";
import { cn, formatRelativeDate, formatSalary } from "@/lib/utils";
import { useAppStore } from "./providers";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";

function toUnifiedJob(project: FreelanceProject): UnifiedJob {
  return {
    id: project.id,
    title: project.title,
    company: project.company || project.clientName || "Client",
    location: project.location || project.country || "Remote",
    country: project.country || "Worldwide",
    state: "",
    city: "",
    jobType: "Freelance",
    workMode: project.workMode || "Remote",
    experience: project.experienceLevel || "Not disclosed",
    salaryMin: project.budgetMin,
    salaryMax: project.budgetMax,
    currency: project.currency || "USD",
    description: project.description,
    skills: project.skills,
    postedAt: project.postedAt,
    source: project.source,
    sourceUrl: project.sourceUrl || project.projectUrl,
    applyUrl: project.applyUrl,
    isRemote: (project.workMode || "Remote") === "Remote",
    isVerified: true,
    freelanceCategory: project.category,
    projectDuration: project.duration,
  };
}

export function FreelanceCard({ project }: { project: FreelanceProject }) {
  const { isJobSaved, toggleSaveJob, recordRecentlyViewed } = useAppStore();
  const unified = toUnifiedJob(project);
  const saved = isJobSaved(project.id);

  const budgetLabel =
    formatSalary(project.budgetMin, project.budgetMax, project.currency) ||
    "Not disclosed";
  const durationLabel = project.duration?.trim() || "Not disclosed";
  const clientLabel =
    project.company?.trim() || project.clientName?.trim() || "Not disclosed";

  const categoryVariant =
    project.category === "Company Contract"
      ? "default"
      : project.category === "Direct Client Project"
      ? "success"
      : project.category === "Agency Project"
      ? "purple"
      : "warning";

  const detailHref = project.id.startsWith("freelancer-")
    ? `/freelance/${encodeURIComponent(project.id)}`
    : `/jobs/${encodeURIComponent(project.id)}`;

  return (
    <Card className="flex flex-col justify-between p-5 hover:border-blue-300 dark:hover:border-blue-700">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="mb-1.5 flex flex-wrap items-center gap-1.5">
              <Badge variant={categoryVariant}>{project.category}</Badge>
              <Badge variant="outline">
                <Globe className="h-3 w-3" />
                {project.workMode || "Remote"}
              </Badge>
            </div>
            <Link
              href={detailHref}
              onClick={() => recordRecentlyViewed(unified)}
              className="line-clamp-2 text-[15px] font-semibold text-slate-900 transition-colors hover:text-[#1D4ED8] dark:text-slate-100 dark:hover:text-blue-400"
            >
              {project.title}
            </Link>
            <div className="mt-1 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
              <Building2 className="h-3.5 w-3.5 text-slate-400" />
              <span className="font-medium text-slate-700 dark:text-slate-300">
                {clientLabel}
              </span>
              {project.location && (
                <>
                  <span>•</span>
                  <span>{project.location}</span>
                </>
              )}
            </div>
          </div>

          <Button
            variant="ghost"
            size="icon"
            onClick={() => toggleSaveJob(unified)}
            aria-label={saved ? "Unsave project" : "Save project"}
            title={saved ? "Remove from Saved" : "Save Project"}
          >
            <Bookmark
              className={cn(
                "h-4 w-4",
                saved
                  ? "fill-[#1D4ED8] text-[#1D4ED8] dark:fill-blue-400 dark:text-blue-400"
                  : "text-slate-400"
              )}
            />
          </Button>
        </div>

        <p className="line-clamp-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          {project.description || "Visit the project link for full technical scope and details."}
        </p>

        <div className="grid grid-cols-3 gap-2 rounded-lg border border-slate-100 bg-slate-50/70 px-3 py-2 text-xs dark:border-slate-800 dark:bg-slate-950/60">
          <div className="min-w-0">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Budget
            </span>
            <span className="truncate block font-medium text-slate-800 dark:text-slate-200">
              {budgetLabel}
            </span>
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Duration
            </span>
            <span className="truncate block font-medium text-slate-800 dark:text-slate-200">
              {durationLabel}
            </span>
          </div>
          <div className="min-w-0">
            <span className="block text-[10px] font-medium uppercase tracking-wider text-slate-400">
              Type
            </span>
            <span className="truncate block font-medium text-slate-800 dark:text-slate-200">
              {project.budgetType}
            </span>
          </div>
        </div>

        {project.skills.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.skills.slice(0, 6).map((skill) => (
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

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-800">
        <div className="flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400 min-w-0">
          <Clock className="h-3.5 w-3.5 shrink-0" />
          <span>{formatRelativeDate(project.postedAt)}</span>
          <span>•</span>
          <span className="truncate font-medium text-slate-700 dark:text-slate-300">
            {project.source}
          </span>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <Link href={detailHref} onClick={() => recordRecentlyViewed(unified)}>
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </Link>
          <a href={project.applyUrl} target="_blank" rel="noopener noreferrer">
            <Button size="sm">
              Apply Now
              <ExternalLink className="h-3 w-3" />
            </Button>
          </a>
        </div>
      </div>
    </Card>
  );
}
