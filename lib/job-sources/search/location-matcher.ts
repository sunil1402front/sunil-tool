import { INDIA_STATES } from "@/lib/locations";
import { UnifiedJob } from "@/types/job";

const CITY_ALIASES: Record<string, string[]> = {
  surat: ["surat", "vesu", "piplod", "adajan", "hazira", "katargam", "udhna", "varachha", "dumas", "3950"],
  ahmedabad: ["ahmedabad", "amdavad", "sg highway", "prahlad nagar", "bopal", "satellite", "navrangpura", "sanand", "santej", "cg road", "3800"],
  gandhinagar: ["gandhinagar", "gift city", "infocity", "koba", "3820"],
  "gift city": ["gift city", "gandhinagar", "382355"],
  vadodara: ["vadodara", "baroda", "alkapuri", "makarpura", "halol", "gotri", "manjalpur", "3900"],
  rajkot: ["rajkot", "shapar", "metoda", "kalawad", "150 feet ring", "3600"],
  bharuch: ["bharuch", "ankleshwar", "dahej", "jhagadia", "3920", "3930"],
  ankleshwar: ["ankleshwar", "bharuch", "jhagadia", "3930"],
  vapi: ["vapi", "valsad", "silvassa", "daman", "3961"],
  bhavnagar: ["bhavnagar", "3640"],
  jamnagar: ["jamnagar", "3610"],
  morbi: ["morbi", "wankaner", "3636"],
  mehsana: ["mehsana", "mahesana", "hansalpur", "3840"],
  anand: ["anand", "vidyanagar", "karamsad", "3880"],
  navsari: ["navsari", "3964"],
  junagadh: ["junagadh", "3620"],
  gandhidham: ["gandhidham", "mundra", "kutch", "anjar", "3702"],
  bangalore: ["bangalore", "bengaluru", "whitefield", "koramangala", "indiranagar", "5600"],
  gurugram: ["gurugram", "gurgaon", "cyber city", "1220"],
  mumbai: ["mumbai", "andheri", "powai", "bkc", "lower parel", "4000"],
  pune: ["pune", "hinjewadi", "baner", "kharadi", "magarpatta", "4110"],
};

const GUJARAT_CITIES = (
  INDIA_STATES.find((s) => s.slug === "gujarat")?.cities || []
).map((c) => c.toLowerCase());

export function matchesStateFilter(job: UnifiedJob, stateFilter: string): boolean {
  const target = stateFilter.toLowerCase().trim();
  if (!target || target === "all") return true;

  const hay = `${job.state} ${job.city} ${job.location}`.toLowerCase();
  if (job.state.toLowerCase() === target || hay.includes(target)) {
    return true;
  }

  const stateObj = INDIA_STATES.find(
    (s) => s.name.toLowerCase() === target || s.slug === target
  );
  if (!stateObj) return false;

  for (const city of stateObj.cities) {
    const cityLower = city.toLowerCase();
    const aliases = CITY_ALIASES[cityLower] || [cityLower];
    if (aliases.some((a) => hay.includes(a))) {
      return true;
    }
  }

  return false;
}

export function matchesCityFilter(job: UnifiedJob, cityFilter: string): boolean {
  const target = cityFilter.toLowerCase().trim();
  if (!target || target === "all") return true;

  const hay = `${job.city} ${job.location}`.toLowerCase();
  if (job.city.toLowerCase() === target || hay.includes(target)) {
    return true;
  }

  const aliases = CITY_ALIASES[target];
  if (aliases && aliases.some((a) => hay.includes(a))) {
    return true;
  }

  return false;
}

export function isGujaratLocation(job: UnifiedJob): boolean {
  if (job.state.toLowerCase() === "gujarat") return true;
  const hay = `${job.city} ${job.location}`.toLowerCase();
  if (hay.includes("gujarat")) return true;
  for (const c of GUJARAT_CITIES) {
    const aliases = CITY_ALIASES[c] || [c];
    if (aliases.some((a) => hay.includes(a))) return true;
  }
  return false;
}
