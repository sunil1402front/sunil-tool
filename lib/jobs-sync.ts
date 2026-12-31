import {
  ApiSourceStatus,
  JobSourceReference,
  RedistributionPolicy,
  SourceCategory,
  SyncLogEntry,
  UnifiedJob,
} from "@/types/job";
import { fetchRemotiveJobs } from "./adapters/remotive";
import { fetchArbeitnowJobs } from "./adapters/arbeitnow";
import { fetchJobicyJobs } from "./adapters/jobicy";
import { fetchRemoteOKJobs } from "./adapters/remoteok";
import { fetchWorkingNomadsJobs } from "./adapters/workingnomads";
import { fetchHimalayasJobs } from "./adapters/himalayas";
import {
  isDirectFreelanceOrContract,
  matchesDeveloperCategory,
} from "./adapters/helpers";
import { fetchCompanyAtsJobs } from "./adapters/ats";
import { fetchAdzunaJobs, isAdzunaConfigured } from "./adapters/adzuna";
import { fetchTheMuseJobs } from "./adapters/themuse";
import { fetchUsaJobs, isUsaJobsConfigured } from "./adapters/usajobs";
import { fetchAshbyJobs } from "./job-sources/ats/ashby";
import { fetchWorkableJobs } from "./job-sources/ats/workable";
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
  accessRequirements: string;
  freeUsageLimits: string;
  attributionRequirements: string;
  redistributionPolicy: RedistributionPolicy;
  refreshFrequency: string;
  externalDiscoveryUrl?: string;
  isConfigured: () => boolean;
  fetcher?: () => Promise<UnifiedJob[]>;
}

const SOURCE_DEFINITIONS: SourceDefinition[] = [
  {
    id: "remotive",
    name: "Remotive API",
    category: "Remote & Global API",
    sourceCategory: "LIVE API",
    apiUrl: "https://remotive.com/api/remote-jobs",
    pricing: "Free",
    keyRequired: false,
    accessRequirements: "No key required (public JSON endpoint)",
    freeUsageLimits: "Respectful caching (max 4 requests/hour recommended)",
    attributionRequirements: "Attribute Remotive and link directly to original job URL",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 15 minutes",
    isConfigured: () => true,
    fetcher: fetchRemotiveJobs,
  },
  {
    id: "arbeitnow",
    name: "Arbeitnow API",
    category: "Remote & Global API",
    sourceCategory: "LIVE API",
    apiUrl: "https://www.arbeitnow.com/api/job-board-api",
    pricing: "Free",
    keyRequired: false,
    accessRequirements: "No key required (public JSON endpoint)",
    freeUsageLimits: "Public paginated API; cached 15 min",
    attributionRequirements: "Link back to Arbeitnow job URL",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 15 minutes",
    isConfigured: () => true,
    fetcher: fetchArbeitnowJobs,
  },
  {
    id: "jobicy",
    name: "Jobicy API",
    category: "Remote & Global API",
    sourceCategory: "LIVE API",
    apiUrl: "https://jobicy.com/api/v2/remote-jobs",
    pricing: "Free",
    keyRequired: false,
    accessRequirements: "No key required (public v2 JSON API)",
    freeUsageLimits: "Up to 50 jobs per call; cached 15 min",
    attributionRequirements: "Credit Jobicy and link to original Jobicy listing",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 15 minutes",
    isConfigured: () => true,
    fetcher: fetchJobicyJobs,
  },
  {
    id: "remoteok",
    name: "Remote OK API",
    category: "Remote & Global API",
    sourceCategory: "LIVE API",
    apiUrl: "https://remoteok.com/api",
    pricing: "Free",
    keyRequired: false,
    accessRequirements: "No key required (public JSON feed with User-Agent)",
    freeUsageLimits: "Cache responses; avoid high-frequency polling",
    attributionRequirements: "Required: credit Remote OK and link back to original URL",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 15 minutes",
    isConfigured: () => true,
    fetcher: fetchRemoteOKJobs,
  },
  {
    id: "workingnomads",
    name: "Working Nomads API",
    category: "Remote & Global API",
    sourceCategory: "LIVE API",
    apiUrl: "https://www.workingnomads.com/api/exposed_jobs/",
    pricing: "Free",
    keyRequired: false,
    accessRequirements: "No key required (public exposed jobs feed)",
    freeUsageLimits: "Public feed; cached 15 min",
    attributionRequirements: "Link directly to original Working Nomads listing",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 15 minutes",
    isConfigured: () => true,
    fetcher: fetchWorkingNomadsJobs,
  },
  {
    id: "himalayas",
    name: "Himalayas API",
    category: "Remote & Global API",
    sourceCategory: "LIVE API",
    apiUrl: "https://himalayas.app/jobs/api",
    pricing: "Free",
    keyRequired: false,
    accessRequirements: "No key required (public JSON API)",
    freeUsageLimits: "Paginated public feed (limit=50); cached 15 min",
    attributionRequirements: "Link back to Himalayas application / job URL",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 15 minutes",
    isConfigured: () => true,
    fetcher: fetchHimalayasJobs,
  },
  {
    id: "company-ats",
    name: "Greenhouse & Lever ATS",
    category: "Direct Company ATS",
    sourceCategory: "DIRECT COMPANY CAREER",
    apiUrl: "https://boards-api.greenhouse.io & https://api.lever.co",
    pricing: "Public ATS",
    keyRequired: false,
    accessRequirements: "Public company job board JSON endpoints",
    freeUsageLimits: "Official public ATS endpoints per company token",
    attributionRequirements: "Direct apply URL on official company ATS board",
    redistributionPolicy: "permitted",
    refreshFrequency: "Every 15 minutes",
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
    accessRequirements: "Public Ashby posting API",
    freeUsageLimits: "Official per-company public endpoints",
    attributionRequirements: "Direct apply URL on Ashby company board",
    redistributionPolicy: "permitted",
    refreshFrequency: "Every 15 minutes",
    isConfigured: () => true,
    fetcher: fetchAshbyJobs,
  },
  {
    id: "workable-ats",
    name: "Workable Public Job Widget",
    category: "Direct Company ATS",
    sourceCategory: "DIRECT COMPANY CAREER",
    apiUrl: "https://apply.workable.com/api/v1/widget/accounts/{slug}",
    pricing: "Public ATS",
    keyRequired: false,
    accessRequirements: "Public Workable widget JSON endpoint",
    freeUsageLimits: "Official per-company widget endpoints",
    attributionRequirements: "Direct apply URL on Workable company board",
    redistributionPolicy: "permitted",
    refreshFrequency: "Every 30 minutes",
    isConfigured: () => true,
    fetcher: fetchWorkableJobs,
  },
  {
    id: "gujarat-career-crawler",
    name: "Gujarat Official Career Pages",
    category: "Official Career Pages",
    sourceCategory: "DIRECT COMPANY CAREER",
    apiUrl: "Official Gujarat Company Career URLs (JSON-LD & Robots-Safe)",
    pricing: "Free",
    keyRequired: false,
    accessRequirements: "Robots.txt-respecting official career page checks",
    freeUsageLimits: "Low-rate, timeout-guarded requests; 15 min cache",
    attributionRequirements: "Direct link to official company career portal",
    redistributionPolicy: "permitted",
    refreshFrequency: "Every 15 minutes",
    isConfigured: () => true,
    fetcher: crawlGujaratCareerPages,
  },
  {
    id: "themuse",
    name: "The Muse API",
    category: "Remote & Global API",
    sourceCategory: "LIVE API",
    apiUrl: "https://www.themuse.com/api/public/jobs",
    pricing: "Free Tier / Paid",
    keyRequired: true,
    accessRequirements: "Public tier or optional THEMUSE_API_KEY env var",
    freeUsageLimits: "500 req/hr unauthenticated; 3600 req/hr with API key",
    attributionRequirements: "Link to The Muse landing page",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 30 minutes",
    isConfigured: () => true,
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
    accessRequirements: "Requires ADZUNA_APP_ID & ADZUNA_APP_KEY env vars",
    freeUsageLimits: "Free tier daily/monthly quota per Adzuna API terms",
    attributionRequirements: "Link to Adzuna redirect_url",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 30 minutes",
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
    accessRequirements: "Requires USAJOBS_API_KEY & USAJOBS_USER_AGENT env vars",
    freeUsageLimits: "US Federal government authorized API",
    attributionRequirements: "Direct link to USAJOBS PositionURI",
    redistributionPolicy: "permitted",
    refreshFrequency: "Every 30 minutes",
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
    accessRequirements: "Requires YUBHUB_API_KEY env var",
    freeUsageLimits: "Configured plan quota",
    attributionRequirements: "Per YubHub partner terms",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 30 minutes",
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
    accessRequirements: "Requires JOBIBA_FEED_URL env var",
    freeUsageLimits: "Configured feed quota",
    attributionRequirements: "Per Jobiba feed terms",
    redistributionPolicy: "attribution_required",
    refreshFrequency: "Every 30 minutes",
    isConfigured: isJobibaConfigured,
    fetcher: fetchJobibaJobs,
  },
  {
    id: "weworkremotely",
    name: "We Work Remotely (External Discovery Only)",
    category: "External Discovery Only",
    sourceCategory: "EXTERNAL SEARCH",
    apiUrl: "https://weworkremotely.com/categories/remote-programming-jobs",
    pricing: "External Link",
    keyRequired: false,
    accessRequirements: "Terms restrict third-party job aggregator redistribution",
    freeUsageLimits: "Not redistributed in-app; external discovery link only",
    attributionRequirements: "Must visit weworkremotely.com directly",
    redistributionPolicy: "external_discovery_only",
    refreshFrequency: "External link",
    externalDiscoveryUrl: "https://weworkremotely.com/categories/remote-programming-jobs",
    isConfigured: () => false,
  },
];

interface SyncCache {
  jobs: UnifiedJob[];
  sources: ApiSourceStatus[];
  lastSyncedAt: string;
  expiresAt: number;
}

const CACHE_TTL_MS = 15 * 60 * 1000;
const RATE_LIMIT_COOLDOWN_MS = 10 * 1000;

let syncCache: SyncCache | null = null;
let inflightSync: Promise<SyncCache> | null = null;
let lastForceSyncAt = 0;

const enabledSources = new Map<string, boolean>(
  SOURCE_DEFINITIONS.map((s) => [s.id, s.redistributionPolicy !== "external_discovery_only"])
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
let lastExpiredCount = 0;
let lastUnverifiedCount = 0;

function normalizeApplyUrl(rawUrl: string): string {
  try {
    const u = new URL(rawUrl.trim());
    const params = new URLSearchParams(u.search);
    for (const k of Array.from(params.keys())) {
      if (/^(utm_|ref|source|gh_src|lever-origin)/i.test(k)) {
        params.delete(k);
      }
    }
    u.search = params.toString();
    u.hash = "";
    return u.toString().toLowerCase().replace(/\/+$/, "");
  } catch {
    return rawUrl.trim().toLowerCase();
  }
}

function normalizeFuzzyTitleKey(title: string, company: string): string {
  const cleanTitle = title
    .toLowerCase()
    .replace(/\([^)]*\)/g, " ")
    .replace(/\b(remote|india|ahmedabad|surat|gandhinagar|gujarat|hybrid|urgent|hiring)\b/gi, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  const cleanCompany = company
    .toLowerCase()
    .replace(/\b(pvt\.?|ltd\.?|inc\.?|llc|technologies|solutions)\b/gi, " ")
    .replace(/[^a-z0-9]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return `${cleanTitle}::${cleanCompany}`;
}

function sourcePriorityScore(job: UnifiedJob): number {
  let score = 0;
  if (job.isDirectCompany || job.sourceCategory === "DIRECT COMPANY CAREER") score += 30;
  if (job.sourceCategory === "AUTHORIZED JOB FEED") score += 20;
  if (job.salaryMin != null || job.salaryMax != null) score += 5;
  if (job.skills.length > 0) score += 3;
  return score;
}

function mergeSourceReferences(
  primary: UnifiedJob,
  secondary: UnifiedJob
): JobSourceReference[] {
  const refs = new Map<string, JobSourceReference>();
  for (const r of primary.sourcesList || [{ name: primary.source, url: primary.sourceUrl }]) {
    refs.set(r.name.toLowerCase(), r);
  }
  for (const r of secondary.sourcesList || [{ name: secondary.source, url: secondary.sourceUrl }]) {
    const key = r.name.toLowerCase();
    if (!refs.has(key)) refs.set(key, r);
  }
  return Array.from(refs.values());
}

function deduplicateJobs(jobs: UnifiedJob[]): UnifiedJob[] {
  const byTitleCompany = new Map<string, UnifiedJob>();
  const byFuzzyKey = new Map<string, UnifiedJob>();
  const byApplyUrl = new Map<string, UnifiedJob>();
  let dupes = 0;
  let expired = 0;
  let unverified = 0;

  for (const job of jobs) {
    if (job.status === "expired") {
      expired++;
      continue;
    }
    if (job.status === "unverified") {
      unverified++;
      continue;
    }

    const titleCompanyKey = `${job.title
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim()}::${job.company.toLowerCase().replace(/\s+/g, " ").trim()}`;
    const fuzzyKey = normalizeFuzzyTitleKey(job.title, job.company);
    const urlKey = normalizeApplyUrl(job.applyUrl);

    const existing =
      byTitleCompany.get(titleCompanyKey) ??
      byApplyUrl.get(urlKey) ??
      (fuzzyKey.length > 6 ? byFuzzyKey.get(fuzzyKey) : undefined);

    if (!existing) {
      byTitleCompany.set(titleCompanyKey, job);
      byApplyUrl.set(urlKey, job);
      if (fuzzyKey.length > 6) byFuzzyKey.set(fuzzyKey, job);
    } else {
      dupes++;
      const mergedRefs = mergeSourceReferences(existing, job);
      if (sourcePriorityScore(job) > sourcePriorityScore(existing)) {
        const upgraded = { ...job, sourcesList: mergedRefs };
        byTitleCompany.set(titleCompanyKey, upgraded);
        byApplyUrl.set(urlKey, upgraded);
        if (fuzzyKey.length > 6) byFuzzyKey.set(fuzzyKey, upgraded);
      } else {
        existing.sourcesList = mergedRefs;
      }
    }
  }

  lastDuplicateCount = dupes;
  lastExpiredCount = expired;
  lastUnverifiedCount = unverified;

  const unique = Array.from(new Set(byTitleCompany.values()));
  return unique.sort(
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

function buildSourceRegistryMeta(def: SourceDefinition) {
  return {
    id: def.id,
    name: def.name,
    category: def.category,
    apiUrl: def.apiUrl,
    pricing: def.pricing,
    keyRequired: def.keyRequired,
    accessRequirements: def.accessRequirements,
    freeUsageLimits: def.freeUsageLimits,
    attributionRequirements: def.attributionRequirements,
    redistributionPolicy: def.redistributionPolicy,
    refreshFrequency: def.refreshFrequency,
    externalDiscoveryUrl: def.externalDiscoveryUrl,
  };
}

async function runSource(
  def: SourceDefinition
): Promise<{ jobs: UnifiedJob[]; status: ApiSourceStatus }> {
  const now = new Date().toISOString();
  const baseMeta = buildSourceRegistryMeta(def);

  if (def.redistributionPolicy === "external_discovery_only" || !def.fetcher) {
    return {
      jobs: [],
      status: {
        ...baseMeta,
        enabled: false,
        status: "restricted_external_only",
        jobCount: 0,
        lastSyncedAt: now,
        lastSuccessfulFetch: null,
        error: "Redistribution prohibited by terms — external discovery link only",
      },
    };
  }

  const isEnabled = enabledSources.get(def.id) ?? true;
  if (!isEnabled) {
    return {
      jobs: [],
      status: {
        ...baseMeta,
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
        ...baseMeta,
        requiresKey: true,
        enabled: true,
        status: "unconfigured",
        jobCount: 0,
        lastSyncedAt: now,
        lastSuccessfulFetch: lastSuccessMap.get(def.id) ?? null,
        error: "API key / feed URL not configured in environment variables",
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
        ...baseMeta,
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
        ...baseMeta,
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
  const def = SOURCE_DEFINITIONS.find((s) => s.id === id);
  if (def?.redistributionPolicy === "external_discovery_only") return;
  enabledSources.set(id, enabled);
  syncCache = null;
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
  const activeJobs = jobs.filter((j) => j.status !== "expired" && j.status !== "unverified");

  const suratJobs = activeJobs.filter((j) =>
    `${j.location} ${j.city}`.toLowerCase().includes("surat")
  ).length;
  const ahmedabadJobs = activeJobs.filter((j) =>
    `${j.location} ${j.city}`.toLowerCase().includes("ahmedabad")
  ).length;
  const ahmedabadGandhinagarJobs = activeJobs.filter((j) =>
    /ahmedabad|gandhinagar|gift city/i.test(`${j.location} ${j.city}`)
  ).length;

  const jobsByCity: Record<string, number> = {};
  for (const j of activeJobs) {
    const cityKey = j.city || j.country || "Remote / Other";
    jobsByCity[cityKey] = (jobsByCity[cityKey] || 0) + 1;
  }

  const companiesByIndustry: Record<string, number> = {};
  for (const c of companies) {
    companiesByIndustry[c.industry] = (companiesByIndustry[c.industry] || 0) + 1;
  }

  const gujaratJobs = activeJobs.filter(
    (j) =>
      j.state.toLowerCase() === "gujarat" ||
      /gujarat|ahmedabad|surat|vadodara|gandhinagar|gift city|rajkot|ankleshwar|vapi|bharuch|morbi/i.test(
        j.location
      )
  ).length;

  const reactJobs = activeJobs.filter((j) => matchesDeveloperCategory(j, "react")).length;
  const nextjsJobs = activeJobs.filter((j) => matchesDeveloperCategory(j, "nextjs")).length;
  const frontendJobs = activeJobs.filter((j) => matchesDeveloperCategory(j, "frontend")).length;
  const webJobs = activeJobs.filter((j) => matchesDeveloperCategory(j, "web")).length;
  const phpJobs = activeJobs.filter((j) => matchesDeveloperCategory(j, "php")).length;
  const laravelJobs = activeJobs.filter((j) => matchesDeveloperCategory(j, "laravel")).length;
  const fullstackJobs = activeJobs.filter((j) => matchesDeveloperCategory(j, "fullstack")).length;

  const freelanceProjects = activeJobs.filter(isDirectFreelanceOrContract).length;

  const availableSources = Array.from(new Set(activeJobs.map((j) => j.source))).sort();

  return {
    totalJobs: activeJobs.length,
    reactJobs,
    nextjsJobs,
    frontendJobs,
    webJobs,
    phpJobs,
    laravelJobs,
    fullstackJobs,
    reactNextJobs: activeJobs.filter(
      (j) => matchesDeveloperCategory(j, "react") || matchesDeveloperCategory(j, "nextjs")
    ).length,
    phpLaravelJobs: activeJobs.filter(
      (j) => matchesDeveloperCategory(j, "php") || matchesDeveloperCategory(j, "laravel")
    ).length,
    indiaJobs: activeJobs.filter((j) => j.country === "India").length,
    gujaratJobs,
    suratJobs,
    ahmedabadJobs,
    ahmedabadGandhinagarJobs,
    remoteJobs: activeJobs.filter((j) => j.isRemote || j.workMode === "Remote").length,
    internationalJobs: activeJobs.filter((j) => j.country !== "India").length,
    directCompanyJobs: activeJobs.filter((j) => j.isDirectCompany).length,
    freelanceProjects,
    recentJobs: activeJobs.filter(
      (j) => new Date(j.postedAt).getTime() >= sevenDaysAgo
    ).length,
    worldwideRemoteFromIndia: activeJobs.filter((j) => Boolean(j.indiaEligibleRemote)).length,
    totalCompanies: companies.length,
    indexedCareerPages: companies.filter((c) => Boolean(c.careersUrl)).length,
    failedCareerChecks: companies.filter(
      (c) => c.careerCheckStatus === "error" || c.careerCheckStatus === "blocked"
    ).length,
    duplicateJobs: lastDuplicateCount,
    expiredJobs: lastExpiredCount + activeJobs.filter((j) => j.status === "expired").length,
    unverifiedJobs: lastUnverifiedCount,
    availableSources,
    jobsByCity,
    companiesByIndustry,
  };
}
