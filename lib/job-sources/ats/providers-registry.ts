export interface AtsProviderSpec {
  id: string;
  name: string;
  docsUrl: string;
  publicEndpointPattern: string;
  accessStatus: "Public Free JSON" | "Requires Company Token / Auth" | "No Unrestricted Public Search";
  notes: string;
}

export const ATS_PROVIDERS_REGISTRY: AtsProviderSpec[] = [
  {
    id: "greenhouse",
    name: "Greenhouse",
    docsUrl: "https://developers.greenhouse.io/job-board.html",
    publicEndpointPattern: "https://boards-api.greenhouse.io/v1/boards/{company_slug}/jobs?content=true",
    accessStatus: "Public Free JSON",
    notes: "Active and verified for Stripe, GitLab, Figma, Datadog, Cloudflare.",
  },
  {
    id: "lever",
    name: "Lever",
    docsUrl: "https://github.com/lever/postings-api",
    publicEndpointPattern: "https://api.lever.co/v0/postings/{company_slug}?mode=json",
    accessStatus: "Public Free JSON",
    notes: "Active and verified for CRED and Meesho.",
  },
  {
    id: "ashby",
    name: "Ashby",
    docsUrl: "https://developers.ashbyhq.com/docs/public-job-posting-api",
    publicEndpointPattern: "https://api.ashbyhq.com/posting-api/job-board/{company_slug}",
    accessStatus: "Public Free JSON",
    notes: "Active and verified for Linear, Ramp, Replit, Supabase.",
  },
  {
    id: "smartrecruiters",
    name: "SmartRecruiters",
    docsUrl: "https://developers.smartrecruiters.com/",
    publicEndpointPattern: "https://api.smartrecruiters.com/v1/companies/{company_slug}/postings",
    accessStatus: "Public Free JSON",
    notes: "Public postings endpoint available per company identifier.",
  },
  {
    id: "workable",
    name: "Workable",
    docsUrl: "https://workable.readme.io/reference/jobs-1",
    publicEndpointPattern: "Requires Bearer API token per account",
    accessStatus: "Requires Company Token / Auth",
    notes: "Official Jobs API requires authenticated Workable account token.",
  },
  {
    id: "recruitee",
    name: "Recruitee",
    docsUrl: "https://docs.recruitee.com/",
    publicEndpointPattern: "https://{company_slug}.recruitee.com/api/offers/",
    accessStatus: "Public Free JSON",
    notes: "Per-company subdomain JSON offers feed when enabled by company.",
  },
  {
    id: "personio",
    name: "Personio",
    docsUrl: "https://developer.personio.de/",
    publicEndpointPattern: "https://{company}.jobs.personio.de/xml",
    accessStatus: "Requires Company Token / Auth",
    notes: "Recruiting XML/API requires company-specific XML feed activation.",
  },
  {
    id: "workday",
    name: "Workday",
    docsUrl: "https://developer.workday.com/",
    publicEndpointPattern: "No unrestricted public job-search API",
    accessStatus: "No Unrestricted Public Search",
    notes: "Enterprise tenant APIs require OAuth/partner credentials; official career portals linked directly.",
  },
  {
    id: "teamtailor",
    name: "Teamtailor",
    docsUrl: "https://support.teamtailor.com/",
    publicEndpointPattern: "https://api.teamtailor.com/v1/jobs (API Key required)",
    accessStatus: "Requires Company Token / Auth",
    notes: "Requires X-Api-Version and company-scoped API token.",
  },
  {
    id: "breezy",
    name: "Breezy HR",
    docsUrl: "https://breezy.hr/",
    publicEndpointPattern: "Partner/account API auth required",
    accessStatus: "Requires Company Token / Auth",
    notes: "No unrestricted global public search endpoint.",
  },
  {
    id: "rippling",
    name: "Rippling ATS",
    docsUrl: "https://ats.rippling.com/",
    publicEndpointPattern: "No unrestricted public job-search API",
    accessStatus: "No Unrestricted Public Search",
    notes: "Official company career pages linked directly.",
  },
];
