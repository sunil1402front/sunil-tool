import {
  classifyDeveloperCategories,
  classifyFreelanceCategory,
  classifyOpportunityType,
  isIndiaRemoteEligible,
} from "@/lib/adapters/helpers";
import { SourceCategory, UnifiedJob } from "@/types/job";

const MAX_ACTIVE_AGE_DAYS = 75;

const SUSPICIOUS_TITLE_PATTERNS = [
  /^test\b/i,
  /\b(get rich|earn \$?\d+\/day|work from home data entry|mlm|pyramid)\b/i,
];

export function isValidHttpUrl(urlStr?: string | null): boolean {
  if (!urlStr) return false;
  try {
    const u = new URL(urlStr.trim());
    if (u.protocol !== "https:" && u.protocol !== "http:") return false;
    if (!u.hostname || u.hostname === "example.com" || u.hostname === "localhost") {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function isJobExpired(postedAt: string): boolean {
  const ts = new Date(postedAt).getTime();
  if (Number.isNaN(ts)) return false;
  const ageDays = (Date.now() - ts) / (1000 * 60 * 60 * 24);
  return ageDays > MAX_ACTIVE_AGE_DAYS;
}

export function isSuspiciousOrIncomplete(job: UnifiedJob): boolean {
  if (!job.title || job.title.trim().length < 3) return true;
  if (!job.company || job.company.trim().length < 2) return true;
  if (!isValidHttpUrl(job.applyUrl)) return true;
  if (SUSPICIOUS_TITLE_PATTERNS.some((re) => re.test(job.title))) return true;
  return false;
}

export function normalizeUnifiedJob(
  job: UnifiedJob,
  sourceCategory: SourceCategory = "LIVE API"
): UnifiedJob {
  const nowIso = new Date().toISOString();
  const hasValidApply = isValidHttpUrl(job.applyUrl);
  const expiredByDate = isJobExpired(job.postedAt);
  const incomplete = isSuspiciousOrIncomplete(job);

  const status: UnifiedJob["status"] =
    job.status === "expired" || expiredByDate || !hasValidApply
      ? "expired"
      : incomplete
      ? "unverified"
      : "active";

  const categories =
    job.categories && job.categories.length > 0
      ? job.categories
      : classifyDeveloperCategories(job.title, job.skills, job.description);

  const freelanceCategory =
    job.freelanceCategory ||
    (job.jobType === "Contract" || job.jobType === "Freelance"
      ? classifyFreelanceCategory(job)
      : undefined);

  const normalized: UnifiedJob = {
    ...job,
    externalId: job.externalId || job.id,
    companyLogo: job.companyLogo ?? null,
    employmentType: job.employmentType || job.jobType,
    experience: job.experience?.trim() || "Not disclosed",
    sourceCategory: job.sourceCategory || sourceCategory,
    sourcesList:
      job.sourcesList && job.sourcesList.length > 0
        ? job.sourcesList
        : [{ name: job.source, url: job.sourceUrl || job.applyUrl }],
    indiaEligibleRemote: isIndiaRemoteEligible(
      job.country,
      job.location,
      job.isRemote,
      job.remoteScope
    ),
    categories,
    freelanceCategory,
    lastVerifiedAt: job.lastVerifiedAt || nowIso,
    lastCheckedAt: job.lastCheckedAt || nowIso,
    isVerified: Boolean(job.isVerified && hasValidApply && !incomplete),
    status,
  };

  normalized.opportunityType =
    job.opportunityType || classifyOpportunityType(normalized);

  return normalized;
}
