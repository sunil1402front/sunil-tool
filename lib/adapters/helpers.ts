import {
  DeveloperCategory,
  FreelanceCategory,
  JobType,
  OpportunityType,
  RemoteScope,
  UnifiedJob,
  WorkMode,
} from "@/types/job";

const KNOWN_SKILLS = [
  "React",
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML5",
  "CSS3",
  "HTML",
  "CSS",
  "PHP",
  "Laravel",
  "Symfony",
  "WordPress",
  "CodeIgniter",
  "Livewire",
  "MySQL",
  "Composer",
  "Node.js",
  "GraphQL",
  "Redux",
  "Zustand",
  "TanStack Query",
  "REST API",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "Docker",
  "AWS",
  "Git",
  "Figma",
  "Vite",
  "Shopify",
  "Python",
  "Flutter",
  "React Native",
];

export function extractSkills(text: string, existingTags: string[] = []): string[] {
  const found = new Set<string>();
  for (const tag of existingTags) {
    const clean = tag.trim();
    if (clean && clean.length <= 24) found.add(clean);
  }
  const lower = text.toLowerCase();
  for (const skill of KNOWN_SKILLS) {
    const escaped = skill.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`(^|[^a-z0-9])${escaped}([^a-z0-9]|$)`, "i");
    if (regex.test(lower)) {
      found.add(skill);
    }
  }
  return Array.from(found).slice(0, 10);
}

/**
 * Extract explicit experience requirements from job title/description.
 * Never invents missing experience — returns "Not disclosed" if unspecified.
 */
export function inferExperience(title: string, description = ""): string {
  const combined = `${title} ${description.slice(0, 800)}`;
  const yearsMatch = combined.match(
    /\b(\d{1,2})\s*(?:-|to|–)\s*(\d{1,2})\s*(?:\+?\s*)?(?:years?|yrs?)\b/i
  );
  if (yearsMatch) {
    return `${yearsMatch[1]}–${yearsMatch[2]} yrs`;
  }
  const plusYearsMatch = combined.match(/\b(\d{1,2})\+\s*(?:years?|yrs?)\b/i);
  if (plusYearsMatch) {
    return `${plusYearsMatch[1]}+ yrs`;
  }

  const lower = combined.toLowerCase();
  if (
    /\b(senior|sr\.|staff|principal|lead)\b/i.test(title) ||
    /\bsenior\s+(?:level|developer|engineer)\b/i.test(lower)
  ) {
    return "Senior";
  }
  if (/\b(intern|internship|trainee)\b/i.test(title)) {
    return "Internship";
  }
  if (
    /\b(junior|jr\.|entry[- ]level|fresher)\b/i.test(title) ||
    /\b(fresher|entry[- ]level)\b/i.test(lower)
  ) {
    return "Junior / Entry-level";
  }
  if (/\bmid[- ]?level\b/i.test(lower)) {
    return "Mid-Level";
  }
  return "Not disclosed";
}

export function normalizeJobType(raw?: string): JobType {
  const lower = (raw || "").toLowerCase();
  if (lower.includes("intern")) return "Internship";
  if (lower.includes("freelance")) return "Freelance";
  if (lower.includes("contract")) return "Contract";
  if (lower.includes("part")) return "Part-time";
  return "Full-time";
}

export function classifyRemoteScope(
  location: string,
  isRemote: boolean
): { workMode: WorkMode; remoteScope: RemoteScope } {
  const lower = (location || "").toLowerCase();
  if (!isRemote && !lower.includes("remote")) {
    return {
      workMode: lower.includes("hybrid") ? "Hybrid" : "On-site",
      remoteScope: "On-site/Hybrid",
    };
  }
  if (
    !lower ||
    lower.includes("worldwide") ||
    lower.includes("anywhere") ||
    lower.includes("global") ||
    lower === "remote"
  ) {
    return { workMode: "Remote", remoteScope: "Worldwide" };
  }
  if (
    lower.includes("timezone") ||
    lower.includes("utc") ||
    lower.includes("est") ||
    lower.includes("pst") ||
    lower.includes("cet") ||
    lower.includes("ist") ||
    lower.includes("emea") ||
    lower.includes("apac")
  ) {
    return { workMode: "Remote", remoteScope: "Timezone-specific" };
  }
  if (
    lower.includes("us only") ||
    lower.includes("usa only") ||
    lower.includes("uk only") ||
    lower.includes("only")
  ) {
    return { workMode: "Remote", remoteScope: "Location-restricted" };
  }
  return { workMode: "Remote", remoteScope: "Country-specific" };
}

export function isIndiaRemoteEligible(
  country: string,
  location: string,
  isRemote: boolean,
  remoteScope?: RemoteScope
): boolean {
  if (!isRemote) return false;
  const loc = `${country} ${location}`.toLowerCase();
  if (/\b(india|apac|ist)\b/.test(loc)) return true;
  if (
    /\b(us only|usa only|united states only|uk only|eu only|europe only|canada only|north america only|latam)\b/.test(
      loc
    )
  ) {
    return false;
  }
  if (remoteScope === "Location-restricted") return false;
  if (country === "Worldwide" || remoteScope === "Worldwide") return true;
  return false;
}

function stripOptionalSkillClauses(description: string): string {
  // Remove sentences/clauses describing optional/bonus/nice-to-have skills to avoid false positives
  return description
    .slice(0, 1200)
    .replace(
      /(?:nice to have|bonus|optional|plus|familiarity with|exposure to|good to have)[^.!?\n]*[.!?\n]?/gi,
      " "
    );
}

/**
 * Strict, multi-category developer classification that avoids false positives.
 * Uses title, tags/skills, and non-optional description context.
 */
export function classifyDeveloperCategories(
  title: string,
  skills: string[] = [],
  description = ""
): DeveloperCategory[] {
  const titleLower = title.toLowerCase();
  const skillsLower = skills.map((s) => s.toLowerCase());
  const requiredBody = stripOptionalSkillClauses(description).toLowerCase();
  const cats = new Set<DeveloperCategory>();

  const hasSkill = (re: RegExp) => skillsLower.some((s) => re.test(s));

  const isDevTitle =
    /\b(developer|engineer|programmer|architect|frontend|front[- ]?end|full[- ]?stack|fullstack|web|react|next\.?js|php|laravel|ui )\b/i.test(
      titleLower
    );

  // A. React Developer
  if (
    /\breact(\.js|js)?\b/.test(titleLower) ||
    (/\b(front[- ]?end|ui|web|full[- ]?stack|fullstack|javascript|typescript|software developer|software engineer)\b/.test(
      titleLower
    ) &&
      (hasSkill(/^react(\.js|js)?$/) ||
        /\brequired[^.\n]{0,80}\breact(\.js|js)?\b/.test(requiredBody) ||
        /\bexperience (?:with|in)\s+react(\.js|js)?\b/.test(requiredBody)))
  ) {
    cats.add("react");
  }

  // B. Next.js Developer
  if (
    /\bnext(\.js|js)\b/.test(titleLower) ||
    (isDevTitle &&
      (hasSkill(/^next(\.js|js)$/) ||
        /\b(next\.js|nextjs)\b/.test(requiredBody)))
  ) {
    cats.add("nextjs");
  }

  // C. Frontend Developer
  if (
    /\b(front[- ]?end|frontend|ui developer|ui engineer|ui\/ux developer)\b/.test(
      titleLower
    ) ||
    ((/\b(react|next\.?js|vue|angular)\b/.test(titleLower) ||
      cats.has("react") ||
      cats.has("nextjs")) &&
      !/\b(backend|back-end|devops|sre|infrastructure|data engineer|ml engineer|ios|android)\b/.test(
        titleLower
      ))
  ) {
    cats.add("frontend");
  }

  // E. PHP Developer
  if (
    /\b(php|wordpress|symfony|codeigniter)\b/.test(titleLower) ||
    (isDevTitle &&
      (hasSkill(/^php$/) ||
        /\b(php developer|php\s*[78]|symfony|codeigniter)\b/.test(requiredBody)))
  ) {
    cats.add("php");
  }

  // F. Laravel Developer
  if (
    /\b(laravel|livewire)\b/.test(titleLower) ||
    (isDevTitle && (hasSkill(/^laravel$/) || /\blaravel\b/.test(requiredBody)))
  ) {
    cats.add("laravel");
  }

  // G. Full Stack Developer
  if (
    /\b(full[- ]?stack|fullstack|mern|mean|lamp)\b/.test(titleLower) ||
    (/\bsoftware (?:developer|engineer)\b/.test(titleLower) &&
      /\bfull[- ]?stack\b/.test(requiredBody.slice(0, 350)))
  ) {
    cats.add("fullstack");
  }

  // D. Web Developer
  if (
    /\b(web developer|web engineer|web programmer|wordpress|shopify|e-commerce developer)\b/.test(
      titleLower
    ) ||
    ((cats.has("frontend") ||
      cats.has("fullstack") ||
      cats.has("php") ||
      cats.has("laravel") ||
      cats.has("nextjs")) &&
      /\b(web|website|web app|webapp|web application|html|css|e-commerce|saas|dashboard)\b/.test(
        `${titleLower} ${requiredBody.slice(0, 400)}`
      ))
  ) {
    cats.add("web");
  }

  return Array.from(cats);
}

export function isTargetDeveloperRole(
  title: string,
  description = "",
  skills: string[] = []
): boolean {
  const cats = classifyDeveloperCategories(title, skills, description);
  if (cats.length > 0) return true;
  const titleLower = title.toLowerCase();
  return /\b(react|next\.?js|front[- ]?end|web developer|web engineer|javascript developer|typescript developer|ui developer|ui engineer|php|laravel|symfony|wordpress|full[- ]?stack)\b/i.test(
    titleLower
  );
}

export function classifyFreelanceCategory(
  job: Pick<
    UnifiedJob,
    "source" | "company" | "isDirectCompany" | "description" | "title" | "jobType"
  >
): FreelanceCategory {
  const srcLower = (job.source || "").toLowerCase();
  if (
    srcLower.includes("freelancer.com") ||
    srcLower.includes("upwork") ||
    srcLower.includes("fiverr") ||
    srcLower.includes("guru") ||
    srcLower.includes("peopleperhour")
  ) {
    return "Freelance Marketplace";
  }

  const hay = `${job.company} ${job.title} ${job.description.slice(0, 400)}`.toLowerCase();
  if (
    /\b(agency|studio|consultancy|consulting|solutions|digital|infotech|technologies|systems|web labs)\b/.test(
      hay
    )
  ) {
    return "Agency Project";
  }

  if (job.isDirectCompany) {
    return "Company Contract";
  }

  return "Direct Client Project";
}

/**
 * Strict separation of Freelance Projects vs ordinary Full-time employment.
 * Never mixes ordinary full-time jobs into Freelance Projects.
 */
export function isDirectFreelanceOrContract(job: UnifiedJob): boolean {
  if (job.status === "expired" || job.status === "unverified") return false;
  if (job.freelanceCategory === "Freelance Marketplace") return false;
  if (!isTargetDeveloperRole(job.title, job.description, job.skills)) return false;

  if (job.jobType === "Freelance" || job.jobType === "Contract") {
    return true;
  }

  // Only allow Part-time or title-explicit contract/freelance if NOT marked Full-time
  if (job.jobType === "Full-time") {
    return /\b(freelance|contract(?:or)?|project[- ]based)\b/i.test(job.title);
  }

  return job.jobType === "Part-time";
}

export function classifyOpportunityType(job: UnifiedJob): OpportunityType {
  if (isDirectFreelanceOrContract(job)) return "freelance";
  if (job.isRemote || job.workMode === "Remote") return "remote";
  return "onsite";
}

export function matchesDeveloperCategory(
  job: UnifiedJob,
  category: DeveloperCategory
): boolean {
  const cats =
    job.categories && job.categories.length > 0
      ? job.categories
      : classifyDeveloperCategories(job.title, job.skills, job.description);
  return cats.includes(category);
}
