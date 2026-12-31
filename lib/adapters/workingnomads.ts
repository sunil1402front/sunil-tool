import { UnifiedJob } from "@/types/job";
import { parseLocation } from "@/lib/locations";
import { stripHtml } from "@/lib/utils";
import {
  classifyRemoteScope,
  extractSkills,
  inferExperience,
  isTargetDeveloperRole,
  normalizeJobType,
} from "./helpers";

interface WorkingNomadsJob {
  url: string;
  title: string;
  description?: string;
  company_name?: string;
  category_name?: string;
  tags?: string;
  location?: string;
  pub_date?: string;
}

export async function fetchWorkingNomadsJobs(): Promise<UnifiedJob[]> {
  const res = await fetch("https://www.workingnomads.com/api/exposed_jobs/", {
    headers: { "User-Agent": "DevJobsFinder/1.0" },
    signal: AbortSignal.timeout(10000),
    next: { revalidate: 900 },
  });

  if (!res.ok) {
    throw new Error(`Working Nomads API returned HTTP ${res.status}`);
  }

  const raw = (await res.json()) as WorkingNomadsJob[];
  const list = Array.isArray(raw) ? raw : [];

  return list
    .filter((j) => {
      const cat = (j.category_name || "").toLowerCase();
      return (
        cat.includes("dev") ||
        isTargetDeveloperRole(j.title || "", j.description || "", (j.tags || "").split(","))
      );
    })
    .slice(0, 40)
    .map((j, idx) => {
      const locRaw = j.location || "Worldwide";
      const parsed = parseLocation(locRaw);
      const { workMode, remoteScope } = classifyRemoteScope(locRaw, true);
      const cleanDesc = stripHtml(j.description || "");
      const tags = (j.tags || "")
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean);

      return {
        id: `wn-${idx}-${Buffer.from(j.url || j.title).toString("base64url").slice(0, 12)}`,
        title: j.title,
        company: j.company_name || "Company",
        location: locRaw,
        country: parsed.country,
        state: parsed.state,
        city: parsed.city,
        jobType: normalizeJobType(
          /contract|freelance/i.test(`${j.title} ${cleanDesc.slice(0, 250)}`)
            ? "Contract"
            : "Full-time"
        ),
        workMode,
        remoteScope,
        experience: inferExperience(j.title, cleanDesc),
        salaryMin: null,
        salaryMax: null,
        currency: "USD",
        description: cleanDesc,
        skills: extractSkills(`${j.title} ${cleanDesc}`, tags),
        postedAt: j.pub_date ? new Date(j.pub_date).toISOString() : new Date().toISOString(),
        source: "Working Nomads",
        sourceUrl: j.url,
        applyUrl: j.url,
        isRemote: true,
        isVerified: true,
      };
    });
}
