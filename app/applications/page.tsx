"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ClipboardCheck, ExternalLink, Trash2 } from "lucide-react";
import { ApplicationStatus } from "@/types/job";
import { formatRelativeDate } from "@/lib/utils";
import { useAppStore } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Select } from "@/components/ui/select";

const STATUSES: ApplicationStatus[] = [
  "Interested",
  "Saved",
  "Applied",
  "Interview",
  "Rejected",
  "Selected",
];

export default function ApplicationsPage() {
  const { applications, updateApplicationStatus, removeApplication } =
    useAppStore();
  const [filterStatus, setFilterStatus] = useState<string>("all");

  const filtered =
    filterStatus === "all"
      ? applications
      : applications.filter((a) => a.status === filterStatus);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Application Tracker ({applications.length})
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Track your applications, interview stages, and notes. Applications are submitted directly on employer websites.
          </p>
        </div>

        <Select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value)}
          className="w-44"
        >
          <option value="all">All Statuses</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </Select>
      </div>

      {filtered.length === 0 ? (
        <Card className="p-10 text-center space-y-3">
          <ClipboardCheck className="mx-auto h-8 w-8 text-slate-400" />
          <h2 className="text-base font-semibold text-slate-900 dark:text-white">
            No tracked applications yet
          </h2>
          <p className="text-sm text-slate-500">
            Click &ldquo;Apply Now&rdquo; on any job or update its status on the Job Details page to start tracking.
          </p>
          <Link href="/jobs" className="inline-block">
            <Button size="sm">Find Jobs</Button>
          </Link>
        </Card>
      ) : (
        <div className="space-y-3">
          {filtered.map((app) => (
            <Card key={app.id} className="p-4">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Link
                      href={`/jobs/${encodeURIComponent(app.jobId)}`}
                      className="text-base font-semibold text-slate-900 hover:text-orange-600 dark:text-white"
                    >
                      {app.jobTitle}
                    </Link>
                    <Badge variant="outline">{app.source}</Badge>
                    {app.resumeAttached && (
                      <Badge variant="success">CV: {app.resumeAttached}</Badge>
                    )}
                  </div>
                  <div className="text-xs text-slate-500">
                    {app.company} • {app.location} • Updated{" "}
                    {formatRelativeDate(app.updatedAt)}
                  </div>
                  {app.notes && (
                    <p className="text-xs text-slate-600 dark:text-slate-400 pt-1">
                      Note: {app.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Select
                    value={app.status}
                    onChange={(e) =>
                      updateApplicationStatus(
                        app.id,
                        e.target.value as ApplicationStatus
                      )
                    }
                    className="w-36"
                  >
                    {STATUSES.map((s) => (
                      <option key={s} value={s}>
                        {s}
                      </option>
                    ))}
                  </Select>
                  <a
                    href={app.applyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm">
                      Open Link <ExternalLink className="h-3.5 w-3.5" />
                    </Button>
                  </a>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => removeApplication(app.id)}
                    aria-label="Delete tracked application"
                  >
                    <Trash2 className="h-4 w-4 text-red-500" />
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
