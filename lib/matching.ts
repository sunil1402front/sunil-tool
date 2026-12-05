import { UnifiedJob, UserProfile } from "@/types/job";

export interface MatchResult {
  score: number;
  reasons: string[];
}

export const DEFAULT_USER_PROFILE: UserProfile = {
  name: "Sunil Suthar",
  title: "Frontend Developer | React.js | Next.js | SEO",
  email: "sunilsuthar20122@gmail.com",
  phone: "+91-7016418231",
  linkedinUrl: "https://linkedin.com/in/sunil-suthar",
  githubUrl: "https://github.com/Sunil1402front",
  portfolioUrl: "https://sunilsuthar.in",
  resumeUrl: "/Sunil_Suthar_Frontend_Developer_Resume.pdf",
  resumeFileName: "Sunil_Suthar_Frontend_Developer_Resume.pdf",
  currentCompany: "JOJO App Pvt. Ltd.",
  education: "B.Tech in Computer Engineering (Silver Oak Institute of Engineering and Technology, 2023, CGPA: 9.23)",
  summary:
    "Senior Frontend Developer with nearly 3 years of experience specializing in React.js, Next.js (App Router & Pages Router), TypeScript, Technical SEO, OTT platforms, Razorpay payment workflows, and responsive admin dashboards.",
  skills: [
    "React.js",
    "Next.js",
    "TypeScript",
    "JavaScript",
    "Tailwind CSS",
    "Redux Toolkit",
    "Technical SEO",
    "Razorpay",
    "PostgreSQL",
    "Prisma ORM",
    "HTML5",
    "CSS3",
  ],
  yearsOfExperience: 3,
  preferredLocation: "Ahmedabad, Gujarat, India",
  preferredCountry: "India",
  expectedSalary: 1200000,
  salaryCurrency: "INR",
  remotePreference: "Any",
  preferredTechnologies: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "Technical SEO"],
};

export function calculateJobMatch(
  job: UnifiedJob,
  profile: UserProfile
): MatchResult {
  let score = 0;
  const reasons: string[] = [];

  // 1. Skills & Tech Match (up to 45 points)
  const userSkills = new Set(
    [...profile.skills, ...profile.preferredTechnologies].map((s) =>
      s.toLowerCase().trim()
    )
  );
  const jobText = `${job.title} ${job.description.slice(0, 800)} ${job.skills.join(" ")}`.toLowerCase();
  const matchedSkills: string[] = [];

  for (const skill of userSkills) {
    if (skill && jobText.includes(skill)) {
      matchedSkills.push(skill);
    }
  }

  if (userSkills.size > 0) {
    const ratio = Math.min(1, matchedSkills.length / Math.min(5, userSkills.size));
    const skillPoints = Math.round(ratio * 45);
    score += skillPoints;
    if (matchedSkills.length > 0) {
      reasons.push(
        `${matchedSkills.length} skill match (${matchedSkills.slice(0, 3).join(", ")})`
      );
    }
  }

  // 2. Title / Role Match (up to 25 points)
  const titleLower = job.title.toLowerCase();
  const roleKeywords = [
    "frontend",
    "front-end",
    "react",
    "next.js",
    "nextjs",
    "javascript",
    "typescript",
    "ui developer",
    "web developer",
    "full stack",
    "fullstack",
  ];
  const titleHits = roleKeywords.filter((kw) => titleLower.includes(kw));
  if (titleHits.length > 0) {
    score += Math.min(25, 12 + titleHits.length * 5);
    reasons.push("Role title aligns with profile");
  }

  // 3. Location & Remote Preference Match (up to 18 points)
  if (profile.remotePreference === "Remote" && job.isRemote) {
    score += 18;
    reasons.push("Matches remote preference");
  } else if (
    job.country === "India" &&
    profile.preferredCountry === "India"
  ) {
    score += 18;
    reasons.push("India location match");
  } else if (
    job.isRemote &&
    (job.remoteScope === "Worldwide" || job.country === "Worldwide")
  ) {
    score += 15;
    reasons.push("Remote worldwide (open to India)");
  } else if (profile.remotePreference === "Any") {
    score += 8;
  }

  // 4. Experience Match (up to 7 points)
  const expLower = job.experience.toLowerCase();
  const yrs = profile.yearsOfExperience;
  if (
    (yrs <= 2 && (expLower.includes("junior") || expLower.includes("0-2") || expLower.includes("mid"))) ||
    (yrs >= 2 && yrs <= 5 && expLower.includes("mid")) ||
    (yrs >= 5 && expLower.includes("senior"))
  ) {
    score += 7;
    reasons.push("Experience level fit");
  } else {
    score += 3;
  }

  // 5. Salary Match (up to 5 points)
  if (job.salaryMax != null && job.currency === profile.salaryCurrency) {
    if (job.salaryMax >= profile.expectedSalary) {
      score += 5;
      reasons.push("Meets salary expectation");
    }
  } else {
    score += 3;
  }

  return {
    score: Math.min(99, Math.max(10, score)),
    reasons,
  };
}
