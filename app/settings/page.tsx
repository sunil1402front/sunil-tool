"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  CheckCircle2,
  Database,
  ExternalLink,
  Moon,
  Power,
  RefreshCw,
  ShieldAlert,
  Sun,
  User,
} from "lucide-react";
import { ApiSourceStatus } from "@/types/job";
import { formatRelativeDate } from "@/lib/utils";
import { useAppStore } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

interface SyncDashboardResponse {
  lastSyncedAt: string;
  sources: ApiSourceStatus[];
  stats: {
    totalJobs: number;
    gujaratJobs: number;
    remoteJobs: number;
    freelanceProjects: number;
    duplicateJobs: number;
    expiredJobs: number;
    unverifiedJobs?: number;
  };
}

export default function SettingsPage() {
  const { theme, toggleTheme, showToast } = useAppStore();
  const queryClient = useQueryClient();
  const [syncing, setSyncing] = useState(false);

  const { data } = useQuery<SyncDashboardResponse>({
    queryKey: ["sync-status"],
    queryFn: async () => {
      const res = await fetch("/api/sync");
      if (!res.ok) throw new Error("Failed to fetch sync status");
      return res.json();
    },
  });

  const handleSyncAll = async () => {
    setSyncing(true);
    try {
      const res = await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sync_all" }),
      });
      if (res.ok) {
        await queryClient.invalidateQueries({ queryKey: ["sync-status"] });
        await queryClient.invalidateQueries({ queryKey: ["dashboard-jobs"] });
        await queryClient.invalidateQueries({ queryKey: ["jobs"] });
        showToast("All sources refreshed", "success", "settings-sync");
      }
    } finally {
      setSyncing(false);
    }
  };

  const handleToggleSource = async (sourceId: string, enabled: boolean) => {
    await fetch("/api/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "toggle", sourceId, enabled }),
    });
    await queryClient.invalidateQueries({ queryKey: ["sync-status"] });
    await queryClient.invalidateQueries({ queryKey: ["dashboard-jobs"] });
    await queryClient.invalidateQueries({ queryKey: ["jobs"] });
  };

  return (
    <div className="space-y-6 max-w-6xl">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-white">
            Settings &amp; Source Registry
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Manage appearance, developer profile, scheduled synchronization, and transparent source compliance.
          </p>
        </div>

        <Button onClick={handleSyncAll} loading={syncing} size="sm">
          {!syncing && <RefreshCw className="h-3.5 w-3.5" />}
          Refresh All Sources
        </Button>
      </div>

      {/* Preferences & Profile */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="p-5 flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              Appearance
            </div>
            <p className="text-xs text-slate-500">
              Clean light mode recommended; toggle dark mode anytime.
            </p>
          </div>
          <Button variant="outline" size="sm" onClick={toggleTheme}>
            {theme === "dark" ? (
              <>
                <Sun className="h-4 w-4 text-amber-400" />
                Light Mode
              </>
            ) : (
              <>
                <Moon className="h-4 w-4" />
                Dark Mode
              </>
            )}
          </Button>
        </Card>

        <Card className="p-5 flex items-center justify-between gap-3">
          <div>
            <div className="text-sm font-semibold text-slate-900 dark:text-white">
              Candidate Profile &amp; Resume
            </div>
            <p className="text-xs text-slate-500">
              Update your skills, contact info, and cover note template.
            </p>
          </div>
          <Link href="/profile">
            <Button variant="outline" size="sm">
              <User className="h-4 w-4" />
              Edit Profile
            </Button>
          </Link>
        </Card>
      </div>

      {/* Quality & Deduplication Summary */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        <Card className="p-4">
          <div className="text-xs text-slate-500">Active Listings</div>
          <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
            {data?.stats.totalJobs ?? 0}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-slate-500">Duplicates Merged</div>
          <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
            {data?.stats.duplicateJobs ?? 0}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-slate-500">Expired Filtered</div>
          <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
            {data?.stats.expiredJobs ?? 0}
          </div>
        </Card>
        <Card className="p-4">
          <div className="text-xs text-slate-500">Last Updated</div>
          <div className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">
            {data?.lastSyncedAt ? formatRelativeDate(data.lastSyncedAt) : "—"}
          </div>
        </Card>
      </div>

      {/* Full Source Registry */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-[#1D4ED8]" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              Unified Source Registry &amp; Terms Compliance
            </h2>
          </div>
          <Badge variant="outline">
            Scheduled Refresh Endpoint: /api/cron/refresh
          </Badge>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {(data?.sources ?? []).map((src) => (
            <div
              key={src.id}
              className="flex flex-col gap-3 py-4 md:flex-row md:items-start md:justify-between"
            >
              <div className="space-y-1.5 min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">
                    {src.name}
                  </span>
                  <Badge
                    variant={
                      src.status === "healthy"
                        ? "success"
                        : src.status === "restricted_external_only"
                        ? "warning"
                        : src.status === "unconfigured" || src.status === "disabled"
                        ? "outline"
                        : "warning"
                    }
                  >
                    {src.status === "healthy" && (
                      <CheckCircle2 className="h-3 w-3" />
                    )}
                    {src.status === "restricted_external_only" && (
                      <ShieldAlert className="h-3 w-3" />
                    )}
                    {src.status}
                  </Badge>
                  {src.redistributionPolicy && (
                    <Badge variant="secondary">
                      Policy: {src.redistributionPolicy.replace(/_/g, " ")}
                    </Badge>
                  )}
                  {src.refreshFrequency && (
                    <Badge variant="outline">{src.refreshFrequency}</Badge>
                  )}
                </div>

                <div className="text-xs text-slate-500 dark:text-slate-400">
                  <strong className="text-slate-700 dark:text-slate-300">Endpoint:</strong>{" "}
                  <span className="font-mono text-[11px]">{src.apiUrl}</span>
                </div>

                <div className="grid grid-cols-1 gap-1 text-xs text-slate-500 sm:grid-cols-2 dark:text-slate-400">
                  <div>
                    <strong className="text-slate-700 dark:text-slate-300">Access:</strong>{" "}
                    {src.accessRequirements || "Public"}
                  </div>
                  <div>
                    <strong className="text-slate-700 dark:text-slate-300">Limits:</strong>{" "}
                    {src.freeUsageLimits || "Standard"}
                  </div>
                  <div>
                    <strong className="text-slate-700 dark:text-slate-300">Attribution:</strong>{" "}
                    {src.attributionRequirements || "Link to original source"}
                  </div>
                  <div>
                    <strong className="text-slate-700 dark:text-slate-300">Listings:</strong>{" "}
                    {src.jobCount} active
                    {src.latencyMs != null ? ` (${src.latencyMs}ms)` : ""}
                  </div>
                </div>
              </div>

              <div className="shrink-0 flex items-center gap-2">
                {src.redistributionPolicy === "external_discovery_only" &&
                src.externalDiscoveryUrl ? (
                  <a
                    href={src.externalDiscoveryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button variant="outline" size="sm">
                      Open External Site
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Button>
                  </a>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => handleToggleSource(src.id, !src.enabled)}
                  >
                    <Power className="h-3.5 w-3.5" />
                    {src.enabled ? "Disable" : "Enable"}
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
