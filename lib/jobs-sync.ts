import {
  ApiSourceStatus,
  SourceCategory,
  SyncLogEntry,
  UnifiedJob,
} from "@/types/job";
import { fetchRemotiveJobs } from "./adapters/remotive";
import { fetchArbeitnowJobs } from "./adapters/arbeitnow";
import { fetchJobicyJobs } from "./adapters/jobicy";
import { fetchRemoteOKJobs } from "./adapters/remoteok";
import { fetchCompanyAtsJobs } from "./adapters/ats";
import { fetchAdzunaJobs, isAdzunaConfigured } from "./adapters/adzuna";
import { fetchTheMuseJobs } from "./adapters/themuse";
import { fetchUsaJobs, isUsaJobsConfigured } from "./adapters/usajobs";
import { fetchAshbyJobs } from "./job-sources/ats/ashby";
import {
  crawlGujaratCareerPages,
  getAllManagedCompanies,
} from "./job-sources/ats/career-crawler";
import {
  fetchYubHubJobs,
  isYubHubConfigured,
} from "./job-sources/aggregators/yubhub";
import {
  fetchJobibaJobs,
  isJobibaConfigured,
} from "./job-sources/aggregators/jobiba";
import { normalizeUnifiedJob } from "./job-sources/normalizers/job-normalizer";

interface SourceDefinition {
  id: string;
  name: string;
  category: NonNullable<ApiSourceStatus["category"]>;
  sourceCategory: SourceCategory;
  apiUrl: string;
  pricing: NonNullable<ApiSourceStatus["pricing"]>;
  keyRequired: boolean;
  isConfigured: () => boolean;
  fetcher: () => Promise<UnifiedJob[]>;
}

const SOURCE_DEFINITIONS: SourceDefinition[] = [
  {
    id: "remotive",
    name: "Remotive API",
    category: "International & Remote API",
    sourceCategory: "LIVE API",
    apiUrl: "https://remotive.com/api/remote-jobs",
    pricing: "Free",
    keyRequired: false,
    isConfigured: () => true,
    fetcher: fetchRemotiveJobs,
  },
  {
    id: "arbeitnow",
    name: "Arbeitnow API",
    category: "International & Remote API",
    sourceCategory: "LIVE API",
    apiUrl: "https://www.arbeitnow.com/api/job-board-api",
    pricing: "Free",
    keyRequired: false,
    isConfigured: () => true,
    fetcher: fetchArbeitnowJobs,
  },
  {
    id: "jobicy",
    name: "Jobicy API",
    category: "International & Remote API",
    sourceCategory: "LIVE API",
    apiUrl: "https://jobicy.com/api/v2/remote-jobs",
    pricing: "Free",
    keyRequired: false,
    isConfigured: () => true,
    fetcher: fetchJobicyJobs,
  },
  {
    id: "remoteok",
    name: "Remote OK API",
    category: "International & Remote API",
    sourceCategory: "LIVE API",
    apiUrl: "https://remoteok.com/api",
    pricing: "Free",
    keyRequired: false,
    isConfigured: () => true,
    fetcher: fetchRemoteOKJobs,
  },
  {
    id: "company-ats",
    name: "Greenhouse & Lever ATS",
    category: "Direct Company ATS",
    sourceCategory: "DIRECT COMPANY CAREER",
    apiUrl: "https://boards-api.greenhouse.io & https://api.lever.co",
    pricing: "Public ATS",
    keyRequired: false,
    isConfigured: () => true,
    fetcher: fetchCompanyAtsJobs,
  },
  {
    id: "ashby-ats",
    name: "Ashby Public Job Boards",
    category: "Direct Company ATS",
    sourceCategory: "DIRECT COMPANY CAREER",
    apiUrl: "https://api.ashbyhq.com/posting-api/job-board/{slug}",
    pricing: "Public ATS",
    keyRequired: false,
    isConfigured: () => true,
    fetcher: fetchAshbyJobs,
  },
  {
    id: "gujarat-career-crawler",
    name: "Gujarat Official Career Pages (JSON-LD & Robots-Safe)",
    category: "Direct Company ATS",
    sourceCategory: "DIRECT COMPANY CAREER",
    apiUrl: "Official Gujarat Company Career URLs",
    pricing: "Free",
    keyRequired: false,
    isConfigured: () => true,
    fetcher: crawlGujaratCareerPages,
  },
  {
    id: "themuse",
    name: "The Muse API",
    category: "International & Remote API",
    sourceCategory: "LIVE API",
    apiUrl: "https://www.themuse.com/api/public/jobs",
    pricing: "Free Tier / Paid",
    keyRequired: true,
    isConfigured: () => true, // attempts public call, or uses THEMUSE_API_KEY
    fetcher: fetchTheMuseJobs,
  },
  {
    id: "adzuna",
    name: "Adzuna API (India & Global)",
    category: "Authorized Job Feed",
    sourceCategory: "AUTHORIZED JOB FEED",
    apiUrl: "https://api.adzuna.com/v1/api/jobs",
    pricing: "Free Tier / Paid",
    keyRequired: true,
    isConfigured: isAdzunaConfigured,
    fetcher: fetchAdzunaJobs,
  },
  {
    id: "usajobs",
    name: "USAJOBS API",
    category: "Authorized Job Feed",
    sourceCategory: "AUTHORIZED JOB FEED",
    apiUrl: "https://data.usajobs.gov/api/search",
    pricing: "Free",
    keyRequired: true,
    isConfigured: isUsaJobsConfigured,
    fetcher: fetchUsaJobs,
  },
  {
    id: "yubhub",
    name: "YubHub API",
    category: "Authorized Job Feed",
    sourceCategory: "AUTHORIZED JOB FEED",
    apiUrl: "https://yubhub.co/api/",
    pricing: "Free Tier / Paid",
    keyRequired: true,
    isConfigured: isYubHubConfigured,
    fetcher: fetchYubHubJobs,
  },
  {
    id: "jobiba",
    name: "Jobiba Feeds",
    category: "Authorized Job Feed",
    sourceCategory: "AUTHORIZED JOB FEED",
    apiUrl: "https://jobiba.com/job-feeds",
    pricing: "Free Tier / Paid",
    keyRequired: true,
    isConfigured: isJobibaConfigured,
    fetcher: fetchJobibaJobs,
  },
];

interface SyncCache {
  jobs: UnifiedJob[];
  sources: ApiSourceStatus[];
  lastSyncedAt: string;
  expiresAt: number;
}

const CACHE_TTL_MS = 10 * 60 * 1000;
const RATE_LIMIT_COOLDOWN_MS = 10 * 1000;

let syncCache: SyncCache | null = null;
let inflightSync: Promise<SyncCache> | null = null;
let lastForceSyncAt = 0;

const enabledSources = new Map<string, boolean>(
  SOURCE_DEFINITIONS.map((s) => [s.id, true])
);
const lastSuccessMap = new Map<string, string>();
const syncLogs: SyncLogEntry[] = [];

function appendLog(entry: Omit<SyncLogEntry, "id" | "timestamp">) {
  syncLogs.unshift({
    ...entry,
    id: `log-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
    timestamp: new Date().toISOString(),
  });
  if (syncLogs.length > 80) syncLogs.length = 80;
}

let lastDuplicateCount = 0;

function deduplicateJobs(jobs: UnifiedJob[]): UnifiedJob[] {
  const seen = new Map<string, UnifiedJob>();
  let dupes = 0;
  for (const job of jobs) {
    const key = `${job.title.toLowerCase().replace(/\s+/g, " ").trim()}::${job.company
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim()}`;
    const existing = seen.get(key);
    if (!existing) {
      seen.set(key, job);
    } else {
      dupes++;
      if (job.isDirectCompany && !existing.isDirectCompany) {
        seen.set(key, job);
      }
    }
  }
  lastDuplicateCount = dupes;
  return Array.from(seen.values()).sort(
    (a, b) => new Date(b.postedAt).getTime() - new Date(a.postedAt).getTime()
  );
}

async function fetchWithRetry(fn: () => Promise<UnifiedJob[]>, retries = 1) {
  let lastErr: unknown;
  for (let i = 0; i <= retries; i++) {
    try {
      return await fn();
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

async function runSource(
  def: SourceDefinition
): Promise<{ jobs: UnifiedJob[]; status: ApiSourceStatus }> {
  const now = new Date().toISOString();
  const isEnabled = enabledSources.get(def.id) ?? true;

  if (!isEnabled) {
    return {
      jobs: [],
      status: {
        id: def.id,
        name: def.name,
        category: def.category,
        apiUrl: def.apiUrl,
        pricing: def.pricing,
        keyRequired: def.keyRequired,
        enabled: false,
        status: "disabled",
        jobCount: 0,
        lastSyncedAt: now,
        lastSuccessfulFetch: lastSuccessMap.get(def.id) ?? null,
        error: "Disabled by admin",
      },
    };
  }

  if (def.keyRequired && !def.isConfigured()) {
    return {
      jobs: [],
      status: {
        id: def.id,
        name: def.name,
        category: def.category,
        apiUrl: def.apiUrl,
        pricing: def.pricing,
        keyRequired: true,
        requiresKey: true,
        enabled: true,
        status: "unconfigured",
        jobCount: 0,
        lastSyncedAt: now,
        lastSuccessfulFetch: lastSuccessMap.get(def.id) ?? null,
        error: "API key / feed URL not configured in .env.local",
      },
    };
  }

  const start = Date.now();
  try {
    const rawJobs = await fetchWithRetry(def.fetcher, 1);
    const jobs = rawJobs.map((j) => normalizeUnifiedJob(j, def.sourceCategory));
    const latencyMs = Date.now() - start;
    const finishedAt = new Date().toISOString();
    if (jobs.length > 0) {
      lastSuccessMap.set(def.id, finishedAt);
    }
    appendLog({
      sourceId: def.id,
      sourceName: def.name,
      status: jobs.length > 0 ? "success" : "skipped",
      fetchedCount: jobs.length,
      latencyMs,
      message:
        jobs.length > 0
          ? `Fetched ${jobs.length} verified jobs`
          : "Endpoint responded with 0 matching jobs",
    });

    return {
      jobs,
      status: {
        id: def.id,
        name: def.name,
        category: def.category,
        apiUrl: def.apiUrl,
        pricing: def.pricing,
        keyRequired: def.keyRequired,
        enabled: true,
        status: jobs.length > 0 ? "healthy" : "degraded",
        jobCount: jobs.length,
        lastSyncedAt: finishedAt,
        lastSuccessfulFetch: lastSuccessMap.get(def.id) ?? null,
        latencyMs,
      },
    };
  } catch (err) {
    const latencyMs = Date.now() - start;
    const message = err instanceof Error ? err.message : "Unknown error";
    appendLog({
      sourceId: def.id,
      sourceName: def.name,
      status: "error",
      fetchedCount: 0,
      latencyMs,
      message,
    });

    return {
      jobs: [],
      status: {
        id: def.id,
        name: def.name,
        category: def.category,
        apiUrl: def.apiUrl,
        pricing: def.pricing,
        keyRequired: def.keyRequired,
        enabled: true,
        status: "error",
        jobCount: 0,
        lastSyncedAt: new Date().toISOString(),
        lastSuccessfulFetch: lastSuccessMap.get(def.id) ?? null,
        latencyMs,
        error: message,
      },
    };
  }
}

export async function syncAllJobs(force = false): Promise<SyncCache> {
  if (!force && syncCache && Date.now() < syncCache.expiresAt) {
    return syncCache;
  }

  if (force && syncCache && Date.now() - lastForceSyncAt < RATE_LIMIT_COOLDOWN_MS) {
    return syncCache;
  }

  if (inflightSync) {
    return inflightSync;
  }

  if (force) {
    lastForceSyncAt = Date.now();
  }

  inflightSync = (async () => {
    const results = await Promise.all(SOURCE_DEFINITIONS.map(runSource));
    const combined = results.flatMap((r) => r.jobs);
    const deduped = deduplicateJobs(combined);
    const sources = results.map((r) => r.status);
    const nowIso = new Date().toISOString();

    syncCache = {
      jobs: deduped,
      sources,
      lastSyncedAt: nowIso,
      expiresAt: Date.now() + CACHE_TTL_MS,
    };
    inflightSync = null;
    return syncCache;
  })();

  return inflightSync;
}

export function setSourceEnabled(id: string, enabled: boolean) {
  enabledSources.set(id, enabled);
  syncCache = null; // invalidate cache so next read reflects toggle
}

export async function testSourceConnection(id: string): Promise<ApiSourceStatus | null> {
  const def = SOURCE_DEFINITIONS.find((s) => s.id === id);
  if (!def) return null;
  const { status } = await runSource(def);
  return status;
}

export function getSyncLogs(): SyncLogEntry[] {
  return syncLogs;
}

export async function getJobById(id: string): Promise<UnifiedJob | null> {
  const { jobs } = await syncAllJobs();
  return jobs.find((j) => j.id === id) ?? null;
}

export function computeDashboardStats(jobs: UnifiedJob[]) {
  const sevenDaysAgo = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const companies = getAllManagedCompanies();
  const suratJobs = jobs.filter((j) =>
    `${j.location} ${j.city}`.toLowerCase().includes("surat")
  ).length;
  const ahmedabadJobs = jobs.filter((j) =>
    `${j.location} ${j.city}`.toLowerCase().includes("ahmedabad")
  ).length;

  const jobsByCity: Record<string, number> = {};
  for (const j of jobs) {
    const cityKey = j.city || j.country || "Remote / Other";
    jobsByCity[cityKey] = (jobsByCity[cityKey] || 0) + 1;
  }

  const companiesByIndustry: Record<string, number> = {};
  for (const c of companies) {
    companiesByIndustry[c.industry] = (companiesByIndustry[c.industry] || 0) + 1;
  }

  return {
    totalJobs: jobs.length,
    indiaJobs: jobs.filter((j) => j.country === "India").length,
    gujaratJobs: jobs.filter(
      (j) =>
        j.state.toLowerCase() === "gujarat" ||
        /gujarat|ahmedabad|surat|vadodara|gandhinagar|gift city|rajkot|ankleshwar|vapi|bharuch|morbi/i.test(
          j.location
        )
    ).length,
    suratJobs,
    ahmedabadJobs,
    remoteJobs: jobs.filter((j) => j.isRemote || j.workMode === "Remote").length,
    internationalJobs: jobs.filter((j) => j.country !== "India").length,
    directCompanyJobs: jobs.filter((j) => j.isDirectCompany).length,
    recentJobs: jobs.filter(
      (j) => new Date(j.postedAt).getTime() >= sevenDaysAgo
    ).length,
    worldwideRemoteFromIndia: jobs.filter(
      (j) =>
        j.isRemote &&
        (j.remoteScope === "Worldwide" ||
          j.country === "Worldwide" ||
          j.country === "India")
    ).length,
    totalCompanies: companies.length,
    indexedCareerPages: companies.filter((c) => Boolean(c.careersUrl)).length,
    failedCareerChecks: companies.filter(
      (c) => c.careerCheckStatus === "error" || c.careerCheckStatus === "blocked"
    ).length,
    duplicateJobs: lastDuplicateCount,
    expiredJobs: jobs.filter((j) => j.status === "expired").length,
    jobsByCity,
    companiesByIndustry,
  };
}
