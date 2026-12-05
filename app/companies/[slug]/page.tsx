import React, { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Building2, ExternalLink, Globe, MapPin } from "lucide-react";
import { COMPANY_DIRECTORY } from "@/lib/companies";
import { syncAllJobs } from "@/lib/jobs-sync";
import { JobCard } from "@/components/job-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

async function CompanyJobsSection({
  slug,
  name,
  atsType,
  careersUrl,
}: {
  slug: string;
  name: string;
  atsType?: string;
  careersUrl: string;
}) {
  const { jobs, lastSyncedAt } = await syncAllJobs();
  const companyJobs = jobs.filter(
    (j) =>
      j.company.toLowerCase() === name.toLowerCase() ||
      j.id.startsWith(`gh-${slug}-`) ||
      j.id.startsWith(`lever-${slug}-`)
  );

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-900 dark:text-white">
          Open Developer Positions ({companyJobs.length})
        </h2>
        <span className="text-xs text-slate-500">
          Last checked: {new Date(lastSyncedAt).toLocaleString()}
        </span>
      </div>
      {companyJobs.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {companyJobs.map((job) => (
            <JobCard key={job.id} job={job} />
          ))}
        </div>
      ) : (
        <Card className="p-6 space-y-2">
          <p className="text-sm text-slate-600 dark:text-slate-400">
            {atsType && atsType !== "none"
              ? `No matching frontend/developer vacancies were returned by ${name}'s public ${atsType} board right now.`
              : `${name} does not expose an unauthenticated public ATS JSON endpoint. We never fabricate vacancies — visit their official career portal directly to view live openings.`}
          </p>
          <div>
            <a href={careersUrl} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                Open {name} Careers
                <ExternalLink className="h-3.5 w-3.5" />
              </Button>
            </a>
          </div>
        </Card>
      )}
    </section>
  );
}

export default async function CompanyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const company = COMPANY_DIRECTORY.find((c) => c.slug === slug);
  if (!company) notFound();

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        href="/companies"
        className="inline-flex items-center gap-1.5 text-sm font-medium text-orange-600 hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Company Directory
      </Link>

      <Card className="p-6 space-y-4">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <Building2 className="h-6 w-6 text-orange-600" />
              <h1 className="text-2xl font-bold text-slate-900 dark:text-white">
                {company.name}
              </h1>
              {company.isGujaratBased && (
                <Badge variant="success">Gujarat IT Hub</Badge>
              )}
            </div>
            <p className="mt-1 text-sm text-slate-500">{company.industry}</p>
          </div>

          <div className="flex flex-wrap gap-2">
            <a href={company.website} target="_blank" rel="noopener noreferrer">
              <Button variant="outline" size="sm">
                <Globe className="h-4 w-4" />
                Website
              </Button>
            </a>
            <a
              href={company.careersUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button size="sm">
                Official Career Page
                <ExternalLink className="h-4 w-4" />
              </Button>
            </a>
          </div>
        </div>

        <p className="text-sm text-slate-700 dark:text-slate-300">
          {company.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500">
          <span className="inline-flex items-center gap-1">
            <MapPin className="h-3.5 w-3.5" />
            HQ: {company.headquarters}
          </span>
          {company.indiaHubs.length > 0 && (
            <span>India Hubs: {company.indiaHubs.join(", ")}</span>
          )}
        </div>

        <div className="flex flex-wrap gap-1.5">
          {company.techStack.map((t) => (
            <Badge key={t} variant="secondary">
              {t}
            </Badge>
          ))}
        </div>
      </Card>

      <Suspense fallback={<Skeleton className="h-48 w-full rounded-xl" />}>
        <CompanyJobsSection
          slug={company.slug}
          name={company.name}
          atsType={company.atsType}
          careersUrl={company.careersUrl}
        />
      </Suspense>
    </div>
  );
}
