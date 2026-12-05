"use client";

import React, { useState } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  Activity,
  AlertTriangle,
  Building2,
  CheckCircle2,
  ExternalLink,
  Plus,
  Power,
  RefreshCw,
  Search,
  Server,
  Terminal,
  Trash2,
} from "lucide-react";
import { ApiSourceStatus, SyncLogEntry } from "@/types/job";
import { AtsProviderSpec } from "@/lib/job-sources/ats/providers-registry";
import { ManagedCompany } from "@/lib/job-sources/ats/career-crawler";
import { formatRelativeDate } from "@/lib/utils";
import { useAppStore } from "@/components/providers";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

interface SyncDashboardResponse {
  lastSyncedAt: string;
  sources: ApiSourceStatus[];
  logs: SyncLogEntry[];
  atsProviders: AtsProviderSpec[];
  stats: {
    totalJobs: number;
    indiaJobs: number;
    gujaratJobs: number;
    suratJobs: number;
    ahmedabadJobs: number;
    totalCompanies: number;
    indexedCareerPages: number;
    failedCareerChecks: number;
    duplicateJobs: number;
    expiredJobs: number;
    jobsByCity: Record<string, number>;
    companiesByIndustry: Record<string, number>;
  };
}

export default function SettingsPage() {
  const { theme, toggleTheme } = useAppStore();
  const queryClient = useQueryClient();
  const [syncing, setSyncing] = useState(false);
  const [testingId, setTestingId] = useState<string | null>(null);
  const [verifyingSlug, setVerifyingSlug] = useState<string | null>(null);
  const [showLogs, setShowLogs] = useState(true);

  const [newName, setNewName] = useState("");
  const [newIndustry, setNewIndustry] = useState("IT & Software");
  const [newHq, setNewHq] = useState("Surat, Gujarat");
  const [newWebsite, setNewWebsite] = useState("");
  const [newCareersUrl, setNewCareersUrl] = useState("");
  const [companyMsg, setCompanyMsg] = useState("");
  const [auditQuery, setAuditQuery] = useState("React Developer");
  const [auditState, setAuditState] = useState("Gujarat");
  const [auditCity, setAuditCity] = useState("Surat");

  const { data: auditData, refetch: refetchAudit, isFetching: auditing } = useQuery<{
    funnel: {
      discoverableCompanyPages: number;
      verifiedActiveSources: number;
      storedActiveJobsInLocation: number;
      indexedSearchMatches: number;
      displayedResults: number;
    };
    failedSources: Array<{
      company: string;
      city: string;
      careersUrl: string;
      failureStage: string;
      reason: string;
    }>;
  }>({
    queryKey: ["discovery-audit", auditQuery, auditState, auditCity],
    queryFn: async () => {
      const sp = new URLSearchParams({
        q: auditQuery,
        state: auditState,
        city: auditCity,
      });
      const res = await fetch(`/api/audit?${sp.toString()}`);
      if (!res.ok) throw new Error("Audit failed");
      return res.json();
    },
  });

  const { data } = useQuery<SyncDashboardResponse>({
    queryKey: ["sync-status"],
    queryFn: async () => {
      const res = await fetch("/api/sync");
      if (!res.ok) throw new Error("Failed to fetch sync status");
      return res.json();
    },
  });

  const { data: companiesData } = useQuery<{ companies: ManagedCompany[] }>({
    queryKey: ["admin-companies"],
    queryFn: async () => {
      const res = await fetch("/api/companies");
      if (!res.ok) throw new Error("Failed to fetch companies");
      return res.json();
    },
  });

  const handleSyncAll = async () => {
    setSyncing(true);
    try {
      await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "sync_all" }),
      });
      await queryClient.invalidateQueries({ queryKey: ["sync-status"] });
      await queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
      await queryClient.invalidateQueries({ queryKey: ["dashboard-jobs"] });
      await queryClient.invalidateQueries({ queryKey: ["jobs"] });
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
  };

  const handleTestSource = async (sourceId: string) => {
    setTestingId(sourceId);
    try {
      await fetch("/api/sync", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "test", sourceId }),
      });
      await queryClient.invalidateQueries({ queryKey: ["sync-status"] });
    } finally {
      setTestingId(null);
    }
  };

  const handleAddCompany = async (e: React.FormEvent) => {
    e.preventDefault();
    setCompanyMsg("");
    const res = await fetch("/api/companies", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: newName,
        industry: newIndustry,
        headquarters: newHq,
        indiaHubs: [newHq.split(",")[0].trim()],
        isGujaratBased: newHq.toLowerCase().includes("gujarat"),
        website: newWebsite,
        careersUrl: newCareersUrl,
      }),
    });
    if (res.ok) {
      setNewName("");
      setNewWebsite("");
      setNewCareersUrl("");
      setCompanyMsg("Company added to registry.");
      await queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
      await queryClient.invalidateQueries({ queryKey: ["sync-status"] });
    } else {
      setCompanyMsg("Please enter valid company details and URLs.");
    }
  };

  const handleVerifyCompany = async (slug: string) => {
    setVerifyingSlug(slug);
    try {
      await fetch("/api/companies", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "verify", slug }),
      });
      await queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
      await queryClient.invalidateQueries({ queryKey: ["sync-status"] });
    } finally {
      setVerifyingSlug(null);
    }
  };

  const handleDeleteCompany = async (slug: string) => {
    await fetch(`/api/companies?slug=${encodeURIComponent(slug)}`, {
      method: "DELETE",
    });
    await queryClient.invalidateQueries({ queryKey: ["admin-companies"] });
    await queryClient.invalidateQueries({ queryKey: ["sync-status"] });
  };

  const stats = data?.stats;
  const topCities = Object.entries(stats?.jobsByCity ?? {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, 10);
  const industries = Object.entries(stats?.companiesByIndustry ?? {}).sort(
    (a, b) => b[1] - a[1]
  );

  return (
    <div className="mx-auto max-w-6xl space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
            Admin Discovery &amp; API Management Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monitor Gujarat company career pages, API health, deduplication, city/industry coverage, and manage sources.
          </p>
        </div>
        <Button variant="outline" size="sm" onClick={toggleTheme}>
          Theme: {theme === "dark" ? "Dark Mode" : "Light Mode"}
        </Button>
      </div>

      {/* Discovery & Sync Metrics */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {[
          { label: "Discovered Companies", value: stats?.totalCompanies ?? 0 },
          { label: "Indexed Career Pages", value: stats?.indexedCareerPages ?? 0 },
          { label: "Total Active Jobs", value: stats?.totalJobs ?? 0 },
          { label: "Gujarat Jobs", value: stats?.gujaratJobs ?? 0 },
          { label: "Surat / Ahmedabad", value: `${stats?.suratJobs ?? 0} / ${stats?.ahmedabadJobs ?? 0}` },
          { label: "Failed Career Checks", value: stats?.failedCareerChecks ?? 0 },
          { label: "Duplicate Jobs Removed", value: stats?.duplicateJobs ?? 0 },
          { label: "Expired Jobs", value: stats?.expiredJobs ?? 0 },
          { label: "India Jobs", value: stats?.indiaJobs ?? 0 },
          { label: "Sync Status", value: data?.lastSyncedAt ? "Active" : "Pending" },
        ].map((m) => (
          <Card key={m.label} className="p-3.5">
            <div className="text-[11px] font-medium text-slate-500">{m.label}</div>
            <div className="mt-1 text-xl font-bold text-slate-900 dark:text-white">
              {m.value}
            </div>
          </Card>
        ))}
      </div>

      {/* Jobs by City & Companies by Industry */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        <Card className="p-4 space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Top Active Job Locations (City / Region)
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {topCities.map(([city, count]) => (
              <Badge key={city} variant="secondary">
                {city}: {count}
              </Badge>
            ))}
          </div>
        </Card>
        <Card className="p-4 space-y-2">
          <h2 className="text-sm font-bold text-slate-900 dark:text-white">
            Indexed Companies by Industry
          </h2>
          <div className="flex flex-wrap gap-1.5">
            {industries.map(([ind, count]) => (
              <Badge key={ind} variant="outline">
                {ind}: {count}
              </Badge>
            ))}
          </div>
        </Card>
      </div>

      {/* Missing Jobs & Pipeline Audit Report */}
      <Card className="p-5 space-y-4 border-amber-200 dark:border-amber-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <AlertTriangle className="h-4 w-4 text-amber-600" />
              Missing Jobs &amp; Pipeline Diagnostic Audit
            </h2>
            <p className="text-xs text-slate-500">
              Compare discoverable company career pages vs. stored, indexed, and displayed jobs for any query and location.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-4">
          <Input
            value={auditQuery}
            onChange={(e) => setAuditQuery(e.target.value)}
            placeholder="Query (e.g. React Developer)"
          />
          <Input
            value={auditState}
            onChange={(e) => setAuditState(e.target.value)}
            placeholder="State (e.g. Gujarat)"
          />
          <Input
            value={auditCity}
            onChange={(e) => setAuditCity(e.target.value)}
            placeholder="City (e.g. Surat)"
          />
          <Button size="sm" onClick={() => refetchAudit()} disabled={auditing}>
            <Search className="h-3.5 w-3.5" />
            {auditing ? "Auditing..." : "Run Missing Jobs Audit"}
          </Button>
        </div>

        {auditData && (
          <>
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-5">
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <div className="text-[10px] uppercase text-slate-500">1. Discoverable Pages</div>
                <div className="text-lg font-bold">{auditData.funnel.discoverableCompanyPages}</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <div className="text-[10px] uppercase text-slate-500">2. Verified Sources</div>
                <div className="text-lg font-bold text-emerald-600">{auditData.funnel.verifiedActiveSources}</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <div className="text-[10px] uppercase text-slate-500">3. Stored in Location</div>
                <div className="text-lg font-bold">{auditData.funnel.storedActiveJobsInLocation}</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <div className="text-[10px] uppercase text-slate-500">4. Search Indexed</div>
                <div className="text-lg font-bold text-orange-600">{auditData.funnel.indexedSearchMatches}</div>
              </div>
              <div className="rounded-lg bg-slate-50 p-3 dark:bg-slate-950">
                <div className="text-[10px] uppercase text-slate-500">5. Displayed (Page 1)</div>
                <div className="text-lg font-bold">{auditData.funnel.displayedResults}</div>
              </div>
            </div>

            {auditData.failedSources.length > 0 && (
              <div className="max-h-52 overflow-y-auto border-t border-slate-100 pt-2 dark:border-slate-800">
                <table className="w-full text-left text-xs">
                  <thead className="text-[11px] uppercase text-slate-500">
                    <tr>
                      <th className="py-1.5 pr-2">Missing / Unextracted Source</th>
                      <th className="py-1.5 pr-2">Failure Stage</th>
                      <th className="py-1.5">Exact Reason</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                    {auditData.failedSources.map((fs) => (
                      <tr key={fs.company}>
                        <td className="py-1.5 pr-2 font-semibold">{fs.company}</td>
                        <td className="py-1.5 pr-2">
                          <Badge variant="warning">{fs.failureStage}</Badge>
                        </td>
                        <td className="py-1.5 text-slate-500">{fs.reason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </>
        )}
      </Card>

      {/* Add & Manage Company Sources */}
      <Card className="p-5 space-y-4">
        <h2 className="inline-flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
          <Building2 className="h-4 w-4 text-emerald-600" />
          Manage Company Career Sources (Add, Verify, Remove)
        </h2>

        <form onSubmit={handleAddCompany} className="grid grid-cols-1 gap-2 sm:grid-cols-6">
          <Input
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder="Company Name"
            required
          />
          <Input
            value={newIndustry}
            onChange={(e) => setNewIndustry(e.target.value)}
            placeholder="Industry"
            required
          />
          <Input
            value={newHq}
            onChange={(e) => setNewHq(e.target.value)}
            placeholder="City, Gujarat"
            required
          />
          <Input
            value={newWebsite}
            onChange={(e) => setNewWebsite(e.target.value)}
            placeholder="https://company.com"
            required
          />
          <Input
            value={newCareersUrl}
            onChange={(e) => setNewCareersUrl(e.target.value)}
            placeholder="https://company.com/careers"
            required
          />
          <Button type="submit" size="sm">
            <Plus className="h-3.5 w-3.5" />
            Add Company
          </Button>
        </form>
        {companyMsg && (
          <p className="text-xs font-medium text-orange-600">{companyMsg}</p>
        )}

        <div className="max-h-72 overflow-y-auto border-t border-slate-100 pt-2 dark:border-slate-800">
          <table className="w-full text-left text-xs">
            <thead className="text-[11px] uppercase text-slate-500">
              <tr>
                <th className="py-2 pr-2">Company</th>
                <th className="py-2 pr-2">Industry</th>
                <th className="py-2 pr-2">Location</th>
                <th className="py-2 pr-2">Career Check</th>
                <th className="py-2 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {(companiesData?.companies ?? []).slice(0, 30).map((c) => (
                <tr key={c.slug}>
                  <td className="py-2 pr-2 font-semibold">{c.name}</td>
                  <td className="py-2 pr-2 text-slate-500">{c.industry}</td>
                  <td className="py-2 pr-2 text-slate-500">{c.headquarters}</td>
                  <td className="py-2 pr-2">
                    <Badge
                      variant={
                        c.careerCheckStatus === "verified"
                          ? "success"
                          : c.careerCheckStatus === "accessible"
                          ? "default"
                          : c.careerCheckStatus === "blocked" || c.careerCheckStatus === "error"
                          ? "warning"
                          : "secondary"
                      }
                    >
                      {c.careerCheckStatus || "unchecked"}
                    </Badge>
                  </td>
                  <td className="py-2 text-right">
                    <div className="inline-flex items-center gap-1">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={verifyingSlug === c.slug}
                        onClick={() => handleVerifyCompany(c.slug)}
                      >
                        <CheckCircle2 className="h-3 w-3" />
                        {verifyingSlug === c.slug ? "Checking..." : "Verify"}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDeleteCompany(c.slug)}
                        aria-label={`Remove ${c.name}`}
                      >
                        <Trash2 className="h-3.5 w-3.5 text-red-500" />
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* API Integrations Table */}
      <Card className="p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="inline-flex items-center gap-2 text-base font-bold text-slate-900 dark:text-white">
              <Server className="h-4 w-4 text-orange-600" />
              Integrated Job APIs &amp; Authorized Feeds
            </h2>
            {data?.lastSyncedAt && (
              <p className="text-xs text-slate-500">
                Last synchronization: {formatRelativeDate(data.lastSyncedAt)}
              </p>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowLogs((v) => !v)}
            >
              <Terminal className="h-3.5 w-3.5" />
              {showLogs ? "Hide Logs" : "View Logs"}
            </Button>
            <Button size="sm" onClick={handleSyncAll} disabled={syncing}>
              <RefreshCw
                className={`h-3.5 w-3.5 ${syncing ? "animate-spin" : ""}`}
              />
              Sync Now
            </Button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
              <tr>
                <th className="py-2.5 pr-3">API Name</th>
                <th className="py-2.5 pr-3">Category</th>
                <th className="py-2.5 pr-3">Pricing / Key</th>
                <th className="py-2.5 pr-3">Status</th>
                <th className="py-2.5 pr-3">Jobs</th>
                <th className="py-2.5 pr-3">Last Success</th>
                <th className="py-2.5 text-right">Controls</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {(data?.sources ?? []).map((src) => (
                <tr key={src.id} className="align-top">
                  <td className="py-3 pr-3">
                    <div className="font-semibold text-slate-900 dark:text-white">
                      {src.name}
                    </div>
                    {src.apiUrl && (
                      <div className="max-w-[220px] truncate text-[11px] text-slate-400">
                        {src.apiUrl}
                      </div>
                    )}
                    {src.error && (
                      <div className="mt-0.5 text-[11px] text-amber-600 dark:text-amber-400">
                        {src.error}
                      </div>
                    )}
                  </td>
                  <td className="py-3 pr-3 text-slate-600 dark:text-slate-300">
                    {src.category || "Job API"}
                  </td>
                  <td className="py-3 pr-3">
                    <div>{src.pricing || "Free"}</div>
                    <div className="text-[11px] text-slate-400">
                      {src.keyRequired ? "Key Required" : "No Key"}
                    </div>
                  </td>
                  <td className="py-3 pr-3">
                    <Badge
                      variant={
                        src.status === "healthy"
                          ? "success"
                          : src.status === "unconfigured" || src.status === "disabled"
                          ? "secondary"
                          : "warning"
                      }
                    >
                      {src.status}
                    </Badge>
                    {src.latencyMs != null && (
                      <div className="mt-1 text-[10px] text-slate-400">
                        {src.latencyMs}ms
                      </div>
                    )}
                  </td>
                  <td className="py-3 pr-3 font-semibold">{src.jobCount}</td>
                  <td className="py-3 pr-3 text-slate-500">
                    {src.lastSuccessfulFetch
                      ? formatRelativeDate(src.lastSuccessfulFetch)
                      : "—"}
                  </td>
                  <td className="py-3 text-right">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={testingId === src.id}
                        onClick={() => handleTestSource(src.id)}
                      >
                        <Activity className="h-3 w-3" />
                        {testingId === src.id ? "Testing..." : "Test"}
                      </Button>
                      <Button
                        variant={src.enabled === false ? "default" : "ghost"}
                        size="sm"
                        onClick={() =>
                          handleToggleSource(src.id, src.enabled === false)
                        }
                      >
                        <Power className="h-3 w-3" />
                        {src.enabled === false ? "Enable" : "Disable"}
                      </Button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* ATS Providers Registry */}
      <Card className="p-5 space-y-3">
        <h2 className="text-base font-bold text-slate-900 dark:text-white">
          ATS Providers Verification Registry
        </h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-slate-200 text-[11px] uppercase tracking-wider text-slate-500 dark:border-slate-800">
              <tr>
                <th className="py-2 pr-3">Provider</th>
                <th className="py-2 pr-3">Access Status</th>
                <th className="py-2 pr-3">Endpoint / Notes</th>
                <th className="py-2 text-right">Docs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {(data?.atsProviders ?? []).map((p) => (
                <tr key={p.id}>
                  <td className="py-2.5 pr-3 font-semibold text-slate-900 dark:text-white">
                    {p.name}
                  </td>
                  <td className="py-2.5 pr-3">
                    <Badge
                      variant={
                        p.accessStatus === "Public Free JSON"
                          ? "success"
                          : "secondary"
                      }
                    >
                      {p.accessStatus}
                    </Badge>
                  </td>
                  <td className="py-2.5 pr-3 text-slate-600 dark:text-slate-400">
                    <div className="font-mono text-[11px]">
                      {p.publicEndpointPattern}
                    </div>
                    <div className="text-[11px] text-slate-400">{p.notes}</div>
                  </td>
                  <td className="py-2.5 text-right">
                    <a
                      href={p.docsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-orange-600 hover:underline"
                    >
                      Docs <ExternalLink className="h-3 w-3" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Sync Logs */}
      {showLogs && (
        <Card className="p-5 space-y-3">
          <h2 className="text-base font-bold text-slate-900 dark:text-white">
            Recent Synchronization Logs ({data?.logs.length ?? 0})
          </h2>
          {!data?.logs.length ? (
            <p className="text-xs text-slate-500">No sync logs recorded yet.</p>
          ) : (
            <div className="max-h-64 space-y-1.5 overflow-y-auto font-mono text-xs">
              {data.logs.map((log) => (
                <div
                  key={log.id}
                  className="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 px-3 py-2 dark:bg-slate-950"
                >
                  <div className="flex items-center gap-2">
                    <Badge
                      variant={
                        log.status === "success"
                          ? "success"
                          : log.status === "error"
                          ? "destructive"
                          : "secondary"
                      }
                    >
                      {log.status}
                    </Badge>
                    <span className="font-semibold">{log.sourceName}</span>
                    <span className="text-slate-500">{log.message}</span>
                  </div>
                  <span className="text-[11px] text-slate-400">
                    {log.latencyMs}ms • {formatRelativeDate(log.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </Card>
      )}
    </div>
  );
}
