import { INDIA_STATES } from "@/lib/locations";
import { UnifiedJob } from "@/types/job";

const SYNONYM_GROUPS: string[][] = [
  ["react", "react.js", "reactjs", "frontend", "front-end", "next.js", "nextjs", "javascript", "typescript", "ui developer"],
  ["next.js", "nextjs", "react", "react.js", "frontend", "full stack", "fullstack"],
  ["web developer", "web engineer", "frontend", "full stack", "fullstack", "react", "php", "laravel"],
  ["php", "laravel", "wordpress", "symfony", "codeigniter", "livewire"],
  ["laravel", "php", "livewire", "blade", "eloquent"],
  ["node.js", "nodejs", "node", "backend", "express", "nestjs"],
  ["full stack", "fullstack", "full-stack", "mern", "software developer", "software engineer"],
  ["fresher", "junior", "entry level", "entry-level", "intern", "internship", "trainee", "0-1", "0-2"],
];

const GUJARAT_CITIES_LOWER = (
  INDIA_STATES.find((s) => s.slug === "gujarat")?.cities || []
).map((c) => c.toLowerCase());

export interface ParsedSearchQuery {
  raw: string;
  locationTerms: string[];
  roleTerms: string[];
  expandedRoleTerms: string[];
  wantsRemote: boolean;
  wantsGujarat: boolean;
}

const GENERIC_ROLE_WORDS = new Set([
  "developer",
  "engineer",
  "executive",
  "designer",
  "analyst",
  "manager",
  "lead",
  "senior",
  "junior",
]);

export function parseSearchQuery(rawQuery: string): ParsedSearchQuery {
  const clean = rawQuery.trim().toLowerCase();
  const tokens = clean.split(/\s+/).filter((t) => t && t !== "jobs" && t !== "in");

  const locationTerms: string[] = [];
  const roleTerms: string[] = [];
  let wantsRemote = false;
  let wantsGujarat = false;

  for (const tok of tokens) {
    if (tok === "remote") {
      wantsRemote = true;
      continue;
    }
    if (tok === "gujarat") {
      wantsGujarat = true;
      locationTerms.push("gujarat");
      continue;
    }
    if (GUJARAT_CITIES_LOWER.some((c) => c === tok || c.includes(tok))) {
      wantsGujarat = true;
      locationTerms.push(tok);
      continue;
    }
    if (tok === "india") {
      locationTerms.push("india");
      continue;
    }
    roleTerms.push(tok);
  }

  const domainTerms = roleTerms.filter((t) => !GENERIC_ROLE_WORDS.has(t));
  const effectiveRoleTerms = domainTerms.length > 0 ? domainTerms : roleTerms;

  const expanded = new Set<string>(effectiveRoleTerms);
  const fullRolePhrase = roleTerms.join(" ");

  for (const group of SYNONYM_GROUPS) {
    const matchesGroup = group.some(
      (term) =>
        (fullRolePhrase && (fullRolePhrase.includes(term) || term.includes(fullRolePhrase))) ||
        effectiveRoleTerms.some((rt) => term.includes(rt) || rt.includes(term))
    );
    if (matchesGroup) {
      for (const term of group) expanded.add(term);
    }
  }

  return {
    raw: clean,
    locationTerms,
    roleTerms: effectiveRoleTerms,
    expandedRoleTerms: Array.from(expanded),
    wantsRemote,
    wantsGujarat,
  };
}

/**
 * Deterministic priority ranking matching exact platform priorities:
 * 1. React Developer
 * 2. Frontend Developer
 * 3. Next.js Developer
 * 4. Web Developer
 * 5. Direct Freelance / Contract
 * 6. Remote Developer Jobs
 * 7. PHP Developer
 * 8. Laravel Developer
 * 9. Ahmedabad & Gandhinagar Jobs
 * 10. Other Gujarat Opportunities
 */
export function scoreOpportunityPriority(job: UnifiedJob): number {
  let score = 0;
  const hay = `${job.title} ${job.skills.join(" ")}`.toLowerCase();
  const loc = `${job.location} ${job.city} ${job.state}`.toLowerCase();

  if (/\breact(\.js|js)?\b/.test(hay)) score += 100;
  if (/\b(front[- ]?end|ui developer|ui engineer)\b/.test(hay)) score += 90;
  if (/\bnext(\.js|js)\b/.test(hay)) score += 85;
  if (/\b(web developer|web engineer|web development)\b/.test(hay)) score += 75;
  if (
    (job.jobType === "Contract" || job.jobType === "Freelance") &&
    job.freelanceCategory !== "Freelance Marketplace"
  ) {
    score += 70;
  }
  if (job.isRemote || job.workMode === "Remote") score += 60;
  if (/\bphp\b/.test(hay)) score += 55;
  if (/\blaravel\b/.test(hay)) score += 50;
  if (/\b(ahmedabad|gandhinagar|gift city)\b/.test(loc)) score += 45;
  else if (
    job.state.toLowerCase() === "gujarat" ||
    /\b(surat|vadodara|rajkot|gujarat)\b/.test(loc)
  ) {
    score += 35;
  }

  if (job.isDirectCompany || job.sourceCategory === "DIRECT COMPANY CAREER") {
    score += 20;
  }

  // Recency boost (up to +15 for jobs within 7 days)
  const ageDays = Math.max(
    0,
    (Date.now() - new Date(job.postedAt).getTime()) / (1000 * 60 * 60 * 24)
  );
  if (!Number.isNaN(ageDays) && ageDays <= 7) {
    score += Math.round(15 - ageDays * 2);
  }

  return score;
}

export function scoreGujaratFirstRelevance(
  job: UnifiedJob,
  parsed: ParsedSearchQuery
): number {
  let score = 0;
  const titleLower = job.title.toLowerCase();
  const hay = `${job.title} ${job.company} ${job.skills.join(" ")} ${job.description.slice(0, 500)}`.toLowerCase();
  const locLower = `${job.location} ${job.city} ${job.state} ${job.country}`.toLowerCase();

  if (parsed.roleTerms.length > 0) {
    const exactHits = parsed.roleTerms.filter((t) => titleLower.includes(t)).length;
    if (exactHits === parsed.roleTerms.length) {
      score += 35;
    } else if (exactHits > 0) {
      score += 22;
    } else {
      const synonymHits = parsed.expandedRoleTerms.filter((t) => hay.includes(t)).length;
      if (synonymHits > 0) {
        score += Math.min(20, 10 + synonymHits * 3);
      } else {
        return -1;
      }
    }
  } else if (parsed.raw) {
    const genericWords = parsed.raw
      .split(/\s+/)
      .filter((t) => t && !parsed.locationTerms.includes(t));
    if (genericWords.length > 0 && !genericWords.some((w) => hay.includes(w))) {
      return -1;
    }
    score += 15;
  }

  if (parsed.locationTerms.length > 0) {
    const exactLocMatch = parsed.locationTerms.some((lt) => locLower.includes(lt));
    if (exactLocMatch) {
      score += 30;
    } else if (
      parsed.wantsGujarat &&
      (job.state.toLowerCase() === "gujarat" ||
        GUJARAT_CITIES_LOWER.some((c) => locLower.includes(c)))
    ) {
      score += 20;
    } else if (job.country === "India") {
      score += 10;
    } else if (
      job.isRemote &&
      (job.remoteScope === "Worldwide" || job.country === "Worldwide")
    ) {
      score += 8;
    } else {
      return -1;
    }
  } else {
    if (/\b(ahmedabad|gandhinagar|gift city)\b/.test(locLower)) {
      score += 28;
    } else if (
      job.state.toLowerCase() === "gujarat" ||
      GUJARAT_CITIES_LOWER.some((c) => locLower.includes(c))
    ) {
      score += 22;
    } else if (job.country === "India") {
      score += 12;
    } else if (job.isRemote && job.remoteScope === "Worldwide") {
      score += 6;
    }
  }

  if (parsed.wantsRemote) {
    if (!job.isRemote && job.workMode !== "Remote") return -1;
    score += 10;
  }

  if (job.isDirectCompany || job.sourceCategory === "DIRECT COMPANY CAREER") {
    score += 12;
  }

  return score;
}
