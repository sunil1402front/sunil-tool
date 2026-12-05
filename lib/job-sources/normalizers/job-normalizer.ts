import { SourceCategory, UnifiedJob } from "@/types/job";

function isValidHttpUrl(urlStr?: string | null): boolean {
  if (!urlStr) return false;
  try {
    const u = new URL(urlStr);
    return u.protocol === "https:" || u.protocol === "http:";
  } catch {
    return false;
  }
}

export function normalizeUnifiedJob(
  job: UnifiedJob,
  sourceCategory: SourceCategory = "LIVE API"
): UnifiedJob {
  const nowIso = new Date().toISOString();
  const hasValidApply = isValidHttpUrl(job.applyUrl);
  const status =
    job.status === "expired"
      ? "expired"
      : !hasValidApply
      ? "expired"
      : "active";

  return {
    ...job,
    externalId: job.externalId || job.id,
    companyLogo: job.companyLogo ?? null,
    employmentType: job.employmentType || job.jobType,
    sourceCategory: job.sourceCategory || sourceCategory,
    lastVerifiedAt: job.lastVerifiedAt || nowIso,
    isVerified: Boolean(job.isVerified && hasValidApply),
    status,
  };
}
