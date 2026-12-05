import { JobType, RemoteScope, WorkMode } from "@/types/job";

const KNOWN_SKILLS = [
  "React",
  "React.js",
  "Next.js",
  "TypeScript",
  "JavaScript",
  "Tailwind CSS",
  "HTML",
  "CSS",
  "Node.js",
  "GraphQL",
  "Redux",
  "Zustand",
  "TanStack Query",
  "Vue.js",
  "Angular",
  "REST API",
  "PostgreSQL",
  "Prisma",
  "MongoDB",
  "Docker",
  "AWS",
  "Git",
  "Figma",
  "Python",
  "Go",
  "Java",
  "Flutter",
  "React Native",
  "AI/ML",
  "DevOps",
  "Kubernetes",
  "Shopify",
  "PHP",
  "Laravel",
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

export function inferExperience(title: string, description = ""): string {
  const combined = `${title} ${description.slice(0, 500)}`.toLowerCase();
  if (
    combined.includes("senior") ||
    combined.includes("sr.") ||
    combined.includes("staff") ||
    combined.includes("principal") ||
    combined.includes("lead")
  ) {
    return "Senior (5+ yrs)";
  }
  if (combined.includes("intern") || combined.includes("internship")) {
    return "Internship";
  }
  if (
    combined.includes("junior") ||
    combined.includes("jr.") ||
    combined.includes("entry") ||
    combined.includes("fresher") ||
    combined.includes("0-2") ||
    combined.includes("1-2")
  ) {
    return "Junior (0-2 yrs)";
  }
  return "Mid-Level (2-5 yrs)";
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
