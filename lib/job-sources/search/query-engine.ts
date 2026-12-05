import { INDIA_STATES } from "@/lib/locations";
import { UnifiedJob } from "@/types/job";

export {
  calculateJobMatch,
  DEFAULT_USER_PROFILE,
} from "@/lib/matching";

const SYNONYM_GROUPS: string[][] = [
  ["react", "react.js", "reactjs", "frontend", "front-end", "next.js", "nextjs", "javascript", "typescript", "ui developer"],
  ["next.js", "nextjs", "react", "react.js", "frontend", "full stack", "fullstack"],
  ["node.js", "nodejs", "node", "backend", "express", "nestjs"],
  ["flutter", "develoer", "mobile engineer", "dart", "react native"],
  ["ai", "ai/ml", "ml", "machine learning", "llm", "agent", "artificial intelligence"],
  ["full stack", "fullstack", "full-stack", "mern", "software developer", "software engineer"],
  ["software developer", "software engineer", "full stack", "fullstack", "web developer", "programmer"],
  ["python", "django", "flask", "fastapi"],
  ["java", "spring", "spring boot", "j2ee"],
  ["data analyst", "business analyst", "analytics", "power bi", "tableau", "sql"],
  ["php", "laravel", "wordpress", "symfony"],
  ["digital marketing", "seo", "sem", "performance marketing", "social media"],
  ["mechanical", "cad", "solidworks", "autocad", "cnc", "manufacturing"],
  ["textile", "apparel", "fashion", "garment", "jacquard"],
  ["chemical", "process engineer", "pharma", "pharmaceutical"],
  ["fresher", "junior", "entry level", "entry-level", "intern", "internship", "trainee", "0-1", "0-2", "0-3"],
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

export function scoreGujaratFirstRelevance(
  job: UnifiedJob,
  parsed: ParsedSearchQuery
): number {
  let score = 0;
  const titleLower = job.title.toLowerCase();
  const hay = `${job.title} ${job.company} ${job.skills.join(" ")} ${job.description.slice(0, 500)}`.toLowerCase();
  const locLower = `${job.location} ${job.city} ${job.state} ${job.country}`.toLowerCase();

  // 1. Exact role terms match (+35)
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
        // Role did not match at all
        return -1;
      }
    }
  } else if (parsed.raw) {
    // Query had only generic words like "Developer" or "Engineer"
    const genericWords = parsed.raw.split(/\s+/).filter((t) => t && !parsed.locationTerms.includes(t));
    if (genericWords.length > 0 && !genericWords.some((w) => hay.includes(w))) {
      return -1;
    }
    score += 15;
  }

  // 2. Location matching & Gujarat-first priority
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
      // Requested a specific location (e.g. Surat) and job is neither there, nor India, nor worldwide remote
      return -1;
    }
  } else {
    // Default Gujarat-first boost even on general searches
    if (
      job.state.toLowerCase() === "gujarat" ||
      GUJARAT_CITIES_LOWER.some((c) => locLower.includes(c))
    ) {
      score += 25;
    } else if (job.country === "India") {
      score += 12;
    } else if (job.isRemote && job.remoteScope === "Worldwide") {
      score += 6;
    }
  }

  // 3. Remote preference
  if (parsed.wantsRemote) {
    if (!job.isRemote && job.workMode !== "Remote") return -1;
    score += 10;
  }

  // 4. Official company career / ATS source-quality advantage
  if (job.isDirectCompany || job.sourceCategory === "DIRECT COMPANY CAREER") {
    score += 12;
  }

  return score;
}
