import { SourceCategory } from "@/types/job";

export interface IndianJobPortal {
  id: string;
  name: string;
  baseUrl: string;
  sourceCategory: SourceCategory;
  apiStatus: string;
  description: string;
  buildSearchUrl: (keyword: string, location?: string) => string;
}

export const INDIAN_JOB_PORTALS: IndianJobPortal[] = [
  {
    id: "linkedin-india",
    name: "LinkedIn Jobs",
    baseUrl: "https://www.linkedin.com/jobs/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "Partner API only (anti-bot protected) — External Search Link",
    description: "Largest professional network for React, Next.js & Frontend roles in India.",
    buildSearchUrl: (kw, loc = "Ahmedabad, Gujarat, India") =>
      `https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(
        kw
      )}&location=${encodeURIComponent(loc)}`,
  },
  {
    id: "naukri",
    name: "Naukri",
    baseUrl: "https://www.naukri.com/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "No unrestricted public API — External Search Link",
    description: "India's #1 job portal for IT & software engineering roles.",
    buildSearchUrl: (kw, loc = "Ahmedabad") => {
      const kSlug = kw.toLowerCase().replace(/[^a-z0-9]+/g, "-");
      const lSlug = loc.toLowerCase().split(",")[0].trim().replace(/[^a-z0-9]+/g, "-");
      return `https://www.naukri.com/${kSlug}-jobs-in-${lSlug}`;
    },
  },
  {
    id: "indeed-india",
    name: "Indeed India",
    baseUrl: "https://in.indeed.com/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "Publisher API deprecated for open search — External Search Link",
    description: "Broad aggregator for India and Gujarat software developer openings.",
    buildSearchUrl: (kw, loc = "Gujarat") =>
      `https://in.indeed.com/jobs?q=${encodeURIComponent(
        kw
      )}&l=${encodeURIComponent(loc)}`,
  },
  {
    id: "instahyre",
    name: "Instahyre",
    baseUrl: "https://www.instahyre.com/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "Authenticated portal — External Search Link",
    description: "Curated tech hiring platform for top Indian product startups.",
    buildSearchUrl: (kw) =>
      `https://www.instahyre.com/search-jobs/?q=${encodeURIComponent(kw)}`,
  },
  {
    id: "cutshort",
    name: "Cutshort",
    baseUrl: "https://cutshort.io/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "No public unauthenticated API — External Search Link",
    description: "AI-matched startup & tech hiring in Bangalore, Pune, Ahmedabad & remote.",
    buildSearchUrl: (kw) =>
      `https://cutshort.io/jobs?q=${encodeURIComponent(kw)}`,
  },
  {
    id: "wellfound-india",
    name: "Wellfound",
    baseUrl: "https://wellfound.com/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "No public unauthenticated API — External Search Link",
    description: "Startup frontend, React, and full-stack roles in India & remote.",
    buildSearchUrl: (kw) =>
      `https://wellfound.com/jobs?q=${encodeURIComponent(kw)}`,
  },
  {
    id: "foundit",
    name: "Foundit (Monster India)",
    baseUrl: "https://www.foundit.in/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "No public unauthenticated API — External Search Link",
    description: "Pan-India job board across IT services and product companies.",
    buildSearchUrl: (kw, loc = "Ahmedabad") =>
      `https://www.foundit.in/srp/results?query=${encodeURIComponent(
        kw
      )}&locations=${encodeURIComponent(loc)}`,
  },
  {
    id: "apna",
    name: "Apna",
    baseUrl: "https://apna.co/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "No public unauthenticated API — External Search Link",
    description: "Fast-growing Indian jobs marketplace across Tier-1 & Tier-2 cities.",
    buildSearchUrl: (kw, loc = "Ahmedabad") =>
      `https://apna.co/jobs?search=${encodeURIComponent(
        kw
      )}&location=${encodeURIComponent(loc)}`,
  },
  {
    id: "glassdoor-india",
    name: "Glassdoor India",
    baseUrl: "https://www.glassdoor.co.in/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "No public unauthenticated API — External Search Link",
    description: "Jobs with company reviews and Indian salary benchmarks.",
    buildSearchUrl: (kw) =>
      `https://www.glassdoor.co.in/Job/india-${kw
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")}-jobs-SRCH_IL.0,5_IN115.htm`,
  },
  {
    id: "gujarat-employment",
    name: "Gujarat Employment Portal",
    baseUrl: "https://employment.gujarat.gov.in/",
    sourceCategory: "EXTERNAL SEARCH",
    apiStatus: "Official Government Portal — Direct Link",
    description: "Official Government of Gujarat employment exchange & job portal.",
    buildSearchUrl: () => `https://employment.gujarat.gov.in/`,
  },
];
