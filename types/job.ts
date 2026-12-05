export type JobType =
  | "Full-time"
  | "Part-time"
  | "Contract"
  | "Freelance"
  | "Internship";

export type WorkMode = "Remote" | "Hybrid" | "On-site";

export type RemoteScope =
  | "Worldwide"
  | "Country-specific"
  | "Timezone-specific"
  | "Location-restricted"
  | "On-site/Hybrid";

export type SourceCategory =
  | "LIVE API"
  | "DIRECT COMPANY CAREER"
  | "AUTHORIZED JOB FEED"
  | "EXTERNAL SEARCH"
  | "FREELANCE SOURCE";

export interface UnifiedJob {
  id: string;
  externalId?: string;
  title: string;
  company: string;
  companyLogo?: string | null;
  location: string;
  country: string;
  state: string;
  city: string;
  jobType: JobType;
  employmentType?: string;
  workMode: WorkMode;
  remoteScope?: RemoteScope;
  experience: string;
  salaryMin: number | null;
  salaryMax: number | null;
  currency: string;
  description: string;
  skills: string[];
  postedAt: string;
  source: string;
  sourceCategory?: SourceCategory;
  sourceUrl: string;
  applyUrl: string;
  isRemote: boolean;
  isVerified: boolean;
  visaSponsorship?: boolean;
  isDirectCompany?: boolean;
  lastVerifiedAt?: string;
  status?: "active" | "unverified" | "expired" | "removed" | "application_unavailable";
}

export interface FreelanceProject {
  id: string;
  title: string;
  clientName?: string;
  budgetMin: number | null;
  budgetMax: number | null;
  currency: string;
  budgetType: "Fixed" | "Hourly";
  skills: string[];
  description: string;
  country: string;
  postedAt: string;
  source: string;
  projectUrl: string;
  applyUrl: string;
  duration?: string;
  experienceLevel?: string;
  bidCount?: number | null;
}

export interface CompanyEntry {
  slug: string;
  name: string;
  industry: string;
  headquarters: string;
  indiaHubs: string[];
  isGujaratBased?: boolean;
  website: string;
  careersUrl: string;
  atsType?: "greenhouse" | "lever" | "ashby" | "smartrecruiters" | "none";
  atsToken?: string;
  description: string;
  techStack: string[];
  lastCheckedAt?: string;
}

export interface ApiSourceStatus {
  id: string;
  name: string;
  category?: "International & Remote API" | "Direct Company ATS" | "Authorized Job Feed" | "Freelance API";
  apiUrl?: string;
  pricing?: "Free" | "Free Tier / Paid" | "Public ATS";
  keyRequired?: boolean;
  enabled?: boolean;
  status: "healthy" | "degraded" | "unconfigured" | "error" | "disabled";
  jobCount: number;
  lastSyncedAt: string;
  lastSuccessfulFetch?: string | null;
  latencyMs?: number;
  error?: string;
  requiresKey?: boolean;
}

export interface SyncLogEntry {
  id: string;
  sourceId: string;
  sourceName: string;
  status: "success" | "error" | "skipped";
  fetchedCount: number;
  latencyMs: number;
  message: string;
  timestamp: string;
}

export type ApplicationStatus =
  | "Interested"
  | "Saved"
  | "Applied"
  | "Interview"
  | "Rejected"
  | "Selected";

export interface ApplicationRecord {
  id: string;
  jobId: string;
  jobTitle: string;
  company: string;
  location: string;
  applyUrl: string;
  source: string;
  status: ApplicationStatus;
  notes: string;
  resumeAttached?: string;
  appliedAt: string;
  updatedAt: string;
}

export interface UserProfile {
  name: string;
  title: string;
  email: string;
  phone: string;
  linkedinUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  resumeUrl: string;
  resumeFileName: string;
  currentCompany: string;
  education: string;
  summary: string;
  skills: string[];
  yearsOfExperience: number;
  preferredLocation: string;
  preferredCountry: string;
  expectedSalary: number;
  salaryCurrency: string;
  remotePreference: "Any" | "Remote" | "Hybrid" | "On-site";
  preferredTechnologies: string[];
}

export interface JobAlert {
  id: string;
  name: string;
  keywords: string[];
  location: string;
  remoteOnly: boolean;
  frequency: "instant" | "daily" | "weekly";
  active: boolean;
  createdAt: string;
}

export interface NotificationItem {
  id: string;
  alertId: string;
  title: string;
  message: string;
  jobId?: string;
  read: boolean;
  createdAt: string;
}
